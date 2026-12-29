import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotatePrompt } from './components/common/RotatePrompt';
import { FloatingStickers } from './components/common/ScrapbookChrome';
import { EditorToolbar } from './components/editor/EditorToolbar';
import { ImageEditorModal } from './components/editor/ImageEditorModal';
import { LetterEditorModal } from './components/editor/LetterEditorModal';
import { Screen1Countdown } from './components/screens/Screen1Countdown';
import { Screen2Spread } from './components/screens/Screen2Spread';
import { Screen3Welcome } from './components/screens/Screen3Welcome';
import { Screen4Resolutions } from './components/screens/Screen4Resolutions';
import { Screen5Hub, type Screen5View } from './components/screens/Screen5Hub';
import { Screen6Closing } from './components/screens/Screen6Closing';
import type { ImageSlotData, ScrapbookContent, ScreenId } from './types/content';
import { exportScrapbookZip, triggerDownload } from './utils/exportZip';
import { clearDraftAndUploads, loadDraft, saveDraft } from './utils/storage';

const CANVAS_W = 1280;
const CANVAS_H = 720;

interface ImageModalState {
  label: string;
  current: ImageSlotData;
  defaultSrc: string;
  apply: (next: ImageSlotData) => void;
}

function getIsEditMode(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('edit') === 'true';
  } catch {
    return false;
  }
}

export default function App() {
  const isEditMode = useMemo(() => getIsEditMode(), []);
  const [content, setContent] = useState<ScrapbookContent | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [screen, setScreen] = useState<ScreenId>('1');
  const [transitionDir, setTransitionDir] = useState<'next' | 'prev' | 'fade'>('fade');
  const [showOutlines, setShowOutlines] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
  const [exportNote, setExportNote] = useState<string | null>(null);
  const [imageModal, setImageModal] = useState<ImageModalState | null>(null);
  const [letterModalOpen, setLetterModalOpen] = useState(false);

  // Responsive scale factor for the fixed 16:9 canvas
  const [scale, setScale] = useState(1);

  const editActive = isEditMode && showOutlines;
  const saveTimerRef = useRef<number | null>(null);

  const fetchBaseContent = useCallback(async (): Promise<ScrapbookContent> => {
    const res = await fetch('/content.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`Could not load content.json (${res.status})`);
    return (await res.json()) as ScrapbookContent;
  }, []);

  // Initial load: normal visitors always see public/content.json;
  // edit mode restores autosaved draft if present.
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        if (isEditMode) {
          const draft = await loadDraft();
          if (draft && active) {
            setContent(draft);
            document.title = `${draft.meta.title} (Edit Mode)`;
            return;
          }
        }
        const base = await fetchBaseContent();
        if (!active) return;
        setContent(base);
        document.title = isEditMode ? `${base.meta.title} (Edit Mode)` : base.meta.title;
      } catch (err) {
        if (active) setLoadError(err instanceof Error ? err.message : 'Failed to load greeting.');
      }
    })();
    return () => {
      active = false;
    };
  }, [fetchBaseContent, isEditMode]);

  // Compute scale to fit 1280x720 cleanly inside viewport
  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const topReserve = isEditMode ? 62 : 0;
      const availH = Math.max(240, vh - topReserve);
      const padX = 0.96;
      const padY = isEditMode ? 0.94 : 0.96;
      const next = Math.min((vw * padX) / CANVAS_W, (availH * padY) / CANVAS_H);
      setScale(Math.max(0.2, Math.min(next, 1.5)));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [isEditMode]);

  // Autosave draft whenever edits happen in ?edit=true
  const updateContent = useCallback(
    (mutator: (draft: ScrapbookContent) => void) => {
      setContent((prev) => {
        if (!prev) return prev;
        const next = structuredClone(prev);
        mutator(next);
        if (isEditMode) {
          setSaveStatus('saving');
          if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
          saveTimerRef.current = window.setTimeout(() => {
            saveDraft(next).finally(() => setSaveStatus('saved'));
          }, 260);
        }
        return next;
      });
    },
    [isEditMode]
  );

  const goTo = useCallback((next: ScreenId, dir: 'next' | 'prev' | 'fade' = 'next') => {
    setTransitionDir(dir);
    setScreen(next);
  }, []);

  // Keyboard arrow navigation (when not typing in inputs or inside modals)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || imageModal || letterModalOpen) return;

      if (e.key === 'ArrowRight') {
        const order: ScreenId[] = ['1', '2', '3', '4', '5', '6'];
        if (screen === '5a' || screen === '5b' || screen === '5c') {
          goTo('5', 'prev');
          return;
        }
        const i = order.indexOf(screen);
        if (i >= 0 && i < order.length - 1) goTo(order[i + 1], 'next');
      } else if (e.key === 'ArrowLeft') {
        if (screen === '5a' || screen === '5b' || screen === '5c') {
          goTo('5', 'prev');
          return;
        }
        const order: ScreenId[] = ['1', '2', '3', '4', '5', '6'];
        const i = order.indexOf(screen);
        if (i > 0) goTo(order[i - 1], 'prev');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, goTo, imageModal, letterModalOpen]);

  const handleEditImage = useCallback(
    (label: string, current: ImageSlotData, defaultSrc: string, apply: (next: ImageSlotData) => void) => {
      setImageModal({ label, current, defaultSrc, apply });
    },
    []
  );

  const handleExportZip = useCallback(async () => {
    if (!content) return;
    setExportNote(null);
    const { blob, filename, imageCount, missingCount } = await exportScrapbookZip(content);
    triggerDownload(blob, filename);
    const msg =
      missingCount > 0
        ? `Exported ${filename} (${imageCount} image(s) bundled, ${missingCount} missing local upload).`
        : `Exported ${filename} with content.json + ${imageCount} uploaded image(s). Drop into public/!`;
    setExportNote(msg);
    window.setTimeout(() => setExportNote(null), 7000);
  }, [content]);

  const handleResetDraft = useCallback(async () => {
    await clearDraftAndUploads();
    const base = await fetchBaseContent();
    setContent(base);
    setSaveStatus('saved');
    setExportNote('Draft cleared — reloaded original public/content.json.');
    window.setTimeout(() => setExportNote(null), 4000);
  }, [fetchBaseContent]);

  const screen5View: Screen5View =
    screen === '5a' ? 'happy' : screen === '5b' ? 'wishes' : screen === '5c' ? 'letter' : 'hub';

  const animClass =
    transitionDir === 'next'
      ? 'page-enter-next'
      : transitionDir === 'prev'
        ? 'page-enter-prev'
        : 'page-enter-fade';

  // Progress dots indicator for visitor mode (subtle, cozy)
  const mainOrder: ScreenId[] = ['1', '2', '3', '4', '5', '6'];
  const activeDotIndex =
    screen === '5a' || screen === '5b' || screen === '5c' ? 4 : mainOrder.indexOf(screen);

  return (
    <div className="relative w-full h-full fabric-bg flex items-center justify-center overflow-hidden select-none">
      <FloatingStickers />

      {/* Rotate prompt shown only on portrait phones (outside edit mode) */}
      <RotatePrompt isEditMode={isEditMode} />

      {/* Editor toolbar rendered ONLY when ?edit=true */}
      {isEditMode && content && (
        <EditorToolbar
          currentScreen={screen}
          onJump={(s) => goTo(s, 'fade')}
          targetDate={content.meta.targetDate}
          onChangeTargetDate={(next) => updateContent((d) => { d.meta.targetDate = next; })}
          showOutlines={showOutlines}
          onToggleOutlines={() => setShowOutlines((v) => !v)}
          saveStatus={saveStatus}
          onExportZip={handleExportZip}
          onResetDraft={handleResetDraft}
          exportNote={exportNote}
        />
      )}

      {/* Fixed 16:9 scaled scrapbook canvas */}
      <div
        className="relative z-10 flex items-center justify-center"
        style={{
          marginTop: isEditMode ? 52 : 0,
        }}
      >
        <div
          style={{
            width: CANVAS_W,
            height: CANVAS_H,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
          className="relative shrink-0"
        >
          {loadError ? (
            <div className="w-full h-full flex items-center justify-center">
              <div className="rounded-2xl bg-[#FBF4E6] p-8 text-center border border-[#C9A68B] shadow-xl">
                <h2 className="font-display font-bold text-2xl text-[#7A1F2E] mb-2">Oops!</h2>
                <p className="font-serif text-lg text-[#6B3A42]">{loadError}</p>
              </div>
            </div>
          ) : !content ? (
            <div className="w-full h-full flex items-center justify-center">
              <p className="font-hand text-4xl text-[#FBF4E6] animate-pulse">
                Opening your scrapbook…
              </p>
            </div>
          ) : (
            <div key={screen} className={`w-full h-full ${animClass}`}>
              {screen === '1' && (
                <Screen1Countdown
                  content={content}
                  editActive={editActive}
                  onUpdate={updateContent}
                  onEditImage={handleEditImage}
                  onNext={() => goTo('2', 'next')}
                />
              )}
              {screen === '2' && (
                <Screen2Spread
                  content={content}
                  editActive={editActive}
                  onUpdate={updateContent}
                  onEditImage={handleEditImage}
                  onPrev={() => goTo('1', 'prev')}
                  onNext={() => goTo('3', 'next')}
                />
              )}
              {screen === '3' && (
                <Screen3Welcome
                  content={content}
                  editActive={editActive}
                  onUpdate={updateContent}
                  onEditImage={handleEditImage}
                  onPrev={() => goTo('2', 'prev')}
                  onNext={() => goTo('4', 'next')}
                />
              )}
              {screen === '4' && (
                <Screen4Resolutions
                  content={content}
                  editActive={editActive}
                  onUpdate={updateContent}
                  onEditImage={handleEditImage}
                  onPrev={() => goTo('3', 'prev')}
                  onNext={() => goTo('5', 'next')}
                />
              )}
              {(screen === '5' || screen === '5a' || screen === '5b' || screen === '5c') && (
                <Screen5Hub
                  view={screen5View}
                  content={content}
                  editActive={editActive}
                  onUpdate={updateContent}
                  onEditImage={handleEditImage}
                  onOpenLetterModal={() => setLetterModalOpen(true)}
                  onSelectView={(v) => {
                    if (v === 'hub') goTo('5', 'prev');
                    else if (v === 'happy') goTo('5a', 'fade');
                    else if (v === 'wishes') goTo('5b', 'fade');
                    else goTo('5c', 'fade');
                  }}
                  onPrev={() => goTo('4', 'prev')}
                  onNext={() => goTo('6', 'next')}
                />
              )}
              {screen === '6' && (
                <Screen6Closing
                  content={content}
                  editActive={editActive}
                  onUpdate={updateContent}
                  onEditImage={handleEditImage}
                  onReplay={() => goTo('1', 'prev')}
                />
              )}
            </div>
          )}

          {/* Subtle progress dots along very bottom edge of the 16:9 canvas */}
          {content && (
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-[#3A2018]/55 backdrop-blur-xs px-3 py-1">
              {mainOrder.map((id, i) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => goTo(id, i > activeDotIndex ? 'next' : 'prev')}
                  aria-label={`Go to screen ${id}`}
                  className={`rounded-full transition-all cursor-pointer ${
                    i === activeDotIndex
                      ? 'w-5 h-2 bg-[#F2B8C6]'
                      : 'w-2 h-2 bg-[#FBF4E6]/55 hover:bg-[#FBF4E6]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image / Crop Modal (only reachable in edit mode) */}
      {isEditMode && imageModal && (
        <ImageEditorModal
          label={imageModal.label}
          initial={imageModal.current}
          defaultSrc={imageModal.defaultSrc}
          onSave={imageModal.apply}
          onClose={() => setImageModal(null)}
        />
      )}

      {/* Full Letter Modal (only reachable in edit mode) */}
      {isEditMode && letterModalOpen && content && (
        <LetterEditorModal
          initialFromName={content.screen5.letterPage.fromName}
          initialSalutation={content.screen5.letterPage.salutation}
          initialBody={content.screen5.letterPage.body}
          onSave={({ fromName, salutation, body }) => {
            updateContent((d) => {
              d.screen5.letterPage.fromName = fromName;
              d.screen5.letterPage.salutation = salutation;
              d.screen5.letterPage.body = body;
            });
          }}
          onClose={() => setLetterModalOpen(false)}
        />
      )}
    </div>
  );
}

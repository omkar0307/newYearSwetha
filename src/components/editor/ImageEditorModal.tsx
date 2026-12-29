import React, { useRef, useState } from 'react';
import { Check, FolderOpen, Link2, RotateCcw, Upload, X, ZoomIn } from 'lucide-react';
import {
  DEFAULT_CROP,
  parseOtterVariant,
  type CropSettings,
  type ImageSlotData,
  type OtterVariant,
} from '../../types/content';
import { saveImageBlob } from '../../utils/storage';
import { useResolvedImageSrc } from '../common/ImageSlot';
import { OtterIllustration } from '../otters/OtterIllustrations';

interface ImageEditorModalProps {
  label: string;
  initial: ImageSlotData;
  defaultSrc: string;
  onSave: (next: ImageSlotData) => void;
  onClose: () => void;
}

const OTTER_OPTIONS: OtterVariant[] = ['party', 'welcome', 'happy', 'wishes', 'letter', 'closing'];

export const ImageEditorModal: React.FC<ImageEditorModalProps> = ({
  label,
  initial,
  defaultSrc,
  onSave,
  onClose,
}) => {
  const [src, setSrc] = useState(initial.src);
  const [alt, setAlt] = useState(initial.alt);
  const [crop, setCrop] = useState<CropSettings>(initial.crop ?? { ...DEFAULT_CROP });
  const [urlInput, setUrlInput] = useState(
    initial.src.startsWith('http://') || initial.src.startsWith('https://') ? initial.src : ''
  );
  const [pathInput, setPathInput] = useState(
    initial.src.startsWith('/') ? initial.src : ''
  );
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ mx: number; my: number; cx: number; cy: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const otterVariant = parseOtterVariant(src);
  const resolvedSrc = useResolvedImageSrc(src);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG, WebP, GIF, or SVG).');
      return;
    }
    setError(null);
    setUploading(true);
    try {
      const id = await saveImageBlob(file);
      setSrc(`idb:${id}`);
      setCrop({ ...DEFAULT_CROP });
      setUrlInput('');
      setPathInput('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save uploaded file.');
    } finally {
      setUploading(false);
    }
  };

  const applyUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setError(null);
    setSrc(trimmed);
  };

  const applyPath = () => {
    let trimmed = pathInput.trim();
    if (!trimmed) return;
    if (!trimmed.startsWith('/') && !trimmed.startsWith('http')) {
      trimmed = `/${trimmed}`;
    }
    setError(null);
    setSrc(trimmed);
    setPathInput(trimmed);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      mx: e.clientX,
      my: e.clientY,
      cx: crop.x,
      cy: crop.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.mx;
    const dy = e.clientY - dragStartRef.current.my;
    // Dragging image right moves focal point left
    const nextX = Math.max(0, Math.min(100, Math.round(dragStartRef.current.cx - dx * 0.35)));
    const nextY = Math.max(0, Math.min(100, Math.round(dragStartRef.current.cy - dy * 0.35)));
    setCrop((c) => ({ ...c, x: nextX, y: nextY }));
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  const handleResetDefault = () => {
    setSrc(defaultSrc);
    setCrop({ ...DEFAULT_CROP });
    setError(null);
    setUrlInput('');
    setPathInput(defaultSrc.startsWith('/') ? defaultSrc : '');
  };

  const handleSave = () => {
    onSave({
      ...initial,
      src,
      alt: alt.trim() || initial.alt,
      crop,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-[#2C1812]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto cute-scroll rounded-2xl bg-[#FBF4E6] border-2 border-[#C9A68B] shadow-2xl text-[#5D2A32]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F5E7D6] border-b border-[#DCC0AC]">
          <div>
            <h3 className="font-display font-bold text-xl text-[#7A1F2E]">Edit Photo</h3>
            <p className="text-xs font-sans text-[#8E5762]">{label}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#EBD5C1] flex items-center justify-center text-[#7A1F2E] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 grid md:grid-cols-2 gap-6">
          {/* Left: Live drag-to-position preview + crop controls */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-sans font-semibold uppercase tracking-wide text-[#8A515C]">
                Preview (drag to reposition)
              </span>
              <button
                type="button"
                onClick={() => setCrop({ ...DEFAULT_CROP })}
                className="text-xs font-sans text-[#7A1F2E] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset crop
              </button>
            </div>

            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#F2E4D6] border-2 border-[#D4B39D] select-none touch-none ${
                dragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {otterVariant ? (
                <div
                  className="w-full h-full flex items-center justify-center p-2"
                  style={{
                    transformOrigin: `${crop.x}% ${crop.y}%`,
                    transform: `scale(${crop.zoom})`,
                  }}
                >
                  <OtterIllustration variant={otterVariant} className="w-full h-full pointer-events-none" />
                </div>
              ) : resolvedSrc ? (
                <img
                  src={resolvedSrc}
                  alt={alt}
                  draggable={false}
                  className="w-full h-full object-cover pointer-events-none"
                  style={{
                    objectPosition: `${crop.x}% ${crop.y}%`,
                    transformOrigin: `${crop.x}% ${crop.y}%`,
                    transform: `scale(${crop.zoom})`,
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs font-serif text-[#8C5B63] px-4 text-center">
                  No preview available yet. Upload a file or paste a valid URL/path.
                </div>
              )}
            </div>

            {/* Sliders */}
            <div className="space-y-2.5 rounded-xl bg-[#FFFDF8] border border-[#E3CCB8] p-3.5 text-xs font-sans">
              <label className="block">
                <div className="flex justify-between mb-1 text-[#7A1F2E] font-medium">
                  <span className="inline-flex items-center gap-1"><ZoomIn className="w-3.5 h-3.5" /> Zoom</span>
                  <span>{Math.round(crop.zoom * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.05}
                  value={crop.zoom}
                  onChange={(e) => setCrop((c) => ({ ...c, zoom: Number(e.target.value) }))}
                  className="w-full accent-[#7A1F2E]"
                />
              </label>

              <label className="block">
                <div className="flex justify-between mb-1 text-[#7A1F2E] font-medium">
                  <span>Horizontal position</span>
                  <span>{crop.x}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={crop.x}
                  onChange={(e) => setCrop((c) => ({ ...c, x: Number(e.target.value) }))}
                  className="w-full accent-[#7A1F2E]"
                />
              </label>

              <label className="block">
                <div className="flex justify-between mb-1 text-[#7A1F2E] font-medium">
                  <span>Vertical position</span>
                  <span>{crop.y}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={crop.y}
                  onChange={(e) => setCrop((c) => ({ ...c, y: Number(e.target.value) }))}
                  className="w-full accent-[#7A1F2E]"
                />
              </label>
            </div>
          </div>

          {/* Right: Source options */}
          <div className="flex flex-col gap-3.5 text-xs font-sans">
            {/* Upload from computer */}
            <div className="rounded-xl bg-[#FFFDF8] border border-[#E3CCB8] p-3.5">
              <div className="font-semibold text-[#7A1F2E] mb-2 flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                Upload from computer
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-lg bg-[#7A1F2E] hover:bg-[#93283A] disabled:opacity-60 text-[#FBF4E6] py-2 font-medium transition-colors cursor-pointer"
              >
                {uploading ? 'Saving locally...' : 'Choose image file'}
              </button>
              <p className="mt-1.5 text-[11px] text-[#8E5762]">
                Stored in your browser (IndexedDB) and bundled when you click Export ZIP.
              </p>
            </div>

            {/* External URL */}
            <div className="rounded-xl bg-[#FFFDF8] border border-[#E3CCB8] p-3.5">
              <div className="font-semibold text-[#7A1F2E] mb-1.5 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5" />
                Paste image URL
              </div>
              <div className="flex gap-1.5">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className="flex-1 min-w-0 rounded-lg border border-[#D4B39D] bg-[#FBF6EE] px-2.5 py-1.5 outline-none focus:border-[#7A1F2E]"
                />
                <button
                  type="button"
                  onClick={applyUrl}
                  className="rounded-lg bg-[#F2B8C6] hover:bg-[#E79BAE] text-[#7A1F2E] font-semibold px-3 py-1.5 cursor-pointer"
                >
                  Use
                </button>
              </div>
            </div>

            {/* Local path */}
            <div className="rounded-xl bg-[#FFFDF8] border border-[#E3CCB8] p-3.5">
              <div className="font-semibold text-[#7A1F2E] mb-1.5 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5" />
                Local path in public/
              </div>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={pathInput}
                  onChange={(e) => setPathInput(e.target.value)}
                  placeholder="/images/photo1.jpg"
                  className="flex-1 min-w-0 rounded-lg border border-[#D4B39D] bg-[#FBF6EE] px-2.5 py-1.5 outline-none focus:border-[#7A1F2E]"
                />
                <button
                  type="button"
                  onClick={applyPath}
                  className="rounded-lg bg-[#F2B8C6] hover:bg-[#E79BAE] text-[#7A1F2E] font-semibold px-3 py-1.5 cursor-pointer"
                >
                  Use
                </button>
              </div>
            </div>

            {/* Built-in cute otter picker */}
            <div className="rounded-xl bg-[#FFFDF8] border border-[#E3CCB8] p-3">
              <div className="font-semibold text-[#7A1F2E] mb-2">Or pick a built-in otter</div>
              <div className="grid grid-cols-6 gap-1.5">
                {OTTER_OPTIONS.map((variant) => {
                  const active = src === `otter:${variant}`;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => {
                        setSrc(`otter:${variant}`);
                        setCrop({ ...DEFAULT_CROP });
                      }}
                      title={`Otter: ${variant}`}
                      className={`aspect-square rounded-lg p-0.5 border cursor-pointer transition-all ${
                        active
                          ? 'bg-[#F9DCE3] border-[#7A1F2E] ring-1 ring-[#7A1F2E]'
                          : 'bg-[#FCF3E7] border-[#E3CCB8] hover:border-[#7A1F2E]'
                      }`}
                    >
                      <OtterIllustration variant={variant} className="w-full h-full" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Alt text */}
            <label className="block">
              <span className="text-[11px] font-semibold text-[#8A515C]">Description (alt text)</span>
              <input
                type="text"
                value={alt}
                onChange={(e) => setAlt(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#D4B39D] bg-[#FFFDF8] px-2.5 py-1.5 outline-none focus:border-[#7A1F2E]"
              />
            </label>

            {error && (
              <p className="rounded-lg bg-[#FCE4E8] border border-[#D98C9B] px-3 py-2 text-[#7A1F2E]">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-3.5 bg-[#F5E7D6] border-t border-[#DCC0AC]">
          <button
            type="button"
            onClick={handleResetDefault}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A68B] bg-[#FFFDF8] hover:bg-[#F9DCE3] px-4 py-1.5 text-xs font-sans font-semibold text-[#7A1F2E] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to default
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-1.5 text-xs font-sans font-medium text-[#7A1F2E] hover:bg-[#EBD5C1] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#7A1F2E] hover:bg-[#93283A] px-5 py-1.5 text-xs font-sans font-semibold text-[#FBF4E6] shadow-sm cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

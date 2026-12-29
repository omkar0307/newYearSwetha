import React, { useEffect, useState } from 'react';
import { ArrowLeft, Heart, Mail, Pencil, Sparkles, Star } from 'lucide-react';
import type { ImageSlotData, ScrapbookContent } from '../../types/content';
import { AddItemButton, RemoveItemButton } from '../common/EditableListControls';
import { EditableText } from '../common/EditableText';
import { ImageSlot } from '../common/ImageSlot';
import { NavArrowButton, WashiTape, WaxSeal } from '../common/ScrapbookChrome';

export type Screen5View = 'hub' | 'happy' | 'wishes' | 'letter';

interface Screen5Props {
  view: Screen5View;
  content: ScrapbookContent;
  editActive: boolean;
  onUpdate: (fn: (draft: ScrapbookContent) => void) => void;
  onEditImage: (label: string, current: ImageSlotData, defaultSrc: string, apply: (next: ImageSlotData) => void) => void;
  onOpenLetterModal: () => void;
  onSelectView: (v: Screen5View) => void;
  onPrev: () => void;
  onNext: () => void;
}

const DEFAULT_POLAROIDS = [
  '/images/polaroid-1.svg',
  '/images/polaroid-2.svg',
  '/images/polaroid-3.svg',
  '/images/polaroid-4.svg',
];

const POLAROID_TILTS = ['-rotate-3', 'rotate-2', 'rotate-3', '-rotate-2'];
const MONTH_ACCENTS = [
  'bg-[#FFFDF8] border-[#DFC7B8]',
  'bg-[#FBEBF0] border-[#E7BDC9]',
  'bg-[#F8EFE2] border-[#DFC7A9]',
  'bg-[#FFF8F1] border-[#E5C9B6]',
];

export const Screen5Hub: React.FC<Screen5Props> = ({
  view,
  content,
  editActive,
  onUpdate,
  onEditImage,
  onOpenLetterModal,
  onSelectView,
  onPrev,
  onNext,
}) => {
  const s = content.screen5;

  // Typewriter reveal state for Screen 5c ("The Sweet Letter")
  const fullLetter = s.letterPage.body;
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (view !== 'letter') {
      setTypedCount(0);
      return;
    }
    if (editActive) {
      setTypedCount(fullLetter.length);
      return;
    }
    setTypedCount(0);
    const interval = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= fullLetter.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 2;
      });
    }, 24);
    return () => window.clearInterval(interval);
  }, [view, editActive, fullLetter]);

  const isTyping = view === 'letter' && !editActive && typedCount < fullLetter.length;
  const visibleLetter = editActive ? fullLetter : fullLetter.slice(0, typedCount);

  /* ----------------------------- HUB VIEW ----------------------------- */
  if (view === 'hub') {
    const cards: Array<{
      key: 'happy' | 'wishes' | 'letter';
      defaultOtter: string;
      tilt: string;
      tape: 'pink' | 'kraft' | 'dot';
    }> = [
      { key: 'happy', defaultOtter: 'otter:happy', tilt: '-rotate-2', tape: 'pink' },
      { key: 'wishes', defaultOtter: 'otter:wishes', tilt: 'rotate-1', tape: 'dot' },
      { key: 'letter', defaultOtter: 'otter:letter', tilt: '-rotate-1', tape: 'kraft' },
    ];

    return (
      <div className="relative w-full h-full flex items-center justify-center p-8">
        <div className="relative w-[1168px] h-[636px] paper-cream paper-dots rounded-[24px] shadow-[0_24px_55px_rgba(25,10,6,0.52)] border border-[#DBC6B0] flex flex-col items-center justify-between px-12 py-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-[18px] border border-dashed border-[#D3A6B3]/65"
          />

          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F9DCE3]/85 border border-[#E4AEBE] px-4 py-1 mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#7A1F2E]" />
              <EditableText
                value={s.eyebrow}
                onChange={(v) => onUpdate((d) => { d.screen5.eyebrow = v; })}
                editActive={editActive}
                as="span"
                className="font-serif italic text-sm text-[#7A1F2E]"
              />
            </div>

            <EditableText
              value={s.heading}
              onChange={(v) => onUpdate((d) => { d.screen5.heading = v; })}
              editActive={editActive}
              as="h1"
              className="font-script text-[68px] leading-[0.95] text-[#7A1F2E]"
            />

            <EditableText
              value={s.subtitle}
              onChange={(v) => onUpdate((d) => { d.screen5.subtitle = v; })}
              editActive={editActive}
              as="p"
              className="font-hand text-[26px] text-[#8A4F5A]"
            />
          </div>

          {/* 3 Tappable Otter Keepsake Cards */}
          <div className="relative z-10 grid grid-cols-3 gap-8 w-full max-w-[980px] my-auto">
            {cards.map(({ key, defaultOtter, tilt, tape }) => {
              const card = s.cards[key];
              return (
                <div
                  key={key}
                  onClick={() => onSelectView(key)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectView(key);
                    }
                  }}
                  className={`group relative cursor-pointer rounded-2xl bg-[#FFFDF8] border border-[#E4CEB9] p-5 pb-6 shadow-[0_14px_26px_rgba(68,30,22,0.16)] flex flex-col items-center text-center transition-all duration-300 ${tilt} hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_22px_36px_rgba(68,30,22,0.24)]`}
                >
                  <WashiTape color={tape} className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-24" />
                  <div className="w-[196px] h-[196px] rounded-xl bg-[#FCF3E7] p-1 mb-3 overflow-hidden border border-[#F0E1D2]">
                    <ImageSlot
                      data={card.otter}
                      editActive={editActive}
                      label="Swap otter"
                      className="w-full h-full rounded-lg"
                      onEdit={() =>
                        onEditImage(`Screen 5 "${card.title}" Otter`, card.otter, defaultOtter, (next) =>
                          onUpdate((d) => { d.screen5.cards[key].otter = next; })
                        )
                      }
                    />
                  </div>
                  <EditableText
                    value={card.title}
                    onChange={(v) => onUpdate((d) => { d.screen5.cards[key].title = v; })}
                    editActive={editActive}
                    as="h3"
                    className="font-display font-bold text-[22px] leading-tight text-[#7A1F2E] mb-1"
                  />
                  <EditableText
                    value={card.subtitle}
                    onChange={(v) => onUpdate((d) => { d.screen5.cards[key].subtitle = v; })}
                    editActive={editActive}
                    as="p"
                    className="font-hand text-[21px] text-[#965C68]"
                  />
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#F9DCE3] group-hover:bg-[#7A1F2E] text-[#7A1F2E] group-hover:text-[#FBF4E6] px-4 py-1 text-xs font-serif font-semibold transition-colors">
                    Open me
                  </span>
                </div>
              );
            })}
          </div>

          <div className="relative z-10 w-full flex items-center justify-between pt-1">
            <NavArrowButton direction="prev" onClick={onPrev} label="Back" />
            <NavArrowButton direction="next" onClick={onNext} label={s.nextLabel || 'Next'} />
          </div>
        </div>
      </div>
    );
  }

  /* ----------------------- 5A: THINGS THAT MAKE ME HAPPY ----------------------- */
  if (view === 'happy') {
    const hp = s.happyPage;
    return (
      <div className="relative w-full h-full flex items-center justify-center p-8">
        <div className="relative w-[1168px] h-[636px] paper-cream paper-lines rounded-[24px] shadow-[0_24px_55px_rgba(25,10,6,0.52)] border border-[#DBC6B0] px-12 py-8 flex flex-col">
          <WashiTape color="pink" className="absolute -top-2 left-16 -rotate-6" />
          <WashiTape color="kraft" className="absolute -top-2 right-16 rotate-6" />

          {/* Top bar */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => onSelectView('hub')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF8] hover:bg-[#F9DCE3] border border-[#C9A68B] text-[#7A1F2E] px-4 py-1.5 font-hand text-xl shadow-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to 3 things
            </button>

            <div className="text-center">
              <EditableText
                value={hp.title}
                onChange={(v) => onUpdate((d) => { d.screen5.happyPage.title = v; })}
                editActive={editActive}
                as="h2"
                className="font-script text-[54px] leading-none text-[#7A1F2E]"
              />
              <EditableText
                value={hp.subtitle}
                onChange={(v) => onUpdate((d) => { d.screen5.happyPage.subtitle = v; })}
                editActive={editActive}
                as="p"
                className="font-hand text-xl text-[#925864]"
              />
            </div>

            <WaxSeal size={50} variant="heart" />
          </div>

          <div className="flex-1 grid grid-cols-12 gap-8 min-h-0 items-center">
            {/* Left list */}
            <div className="col-span-5 rounded-2xl bg-[#FFFDF8]/92 border border-[#E2CCBA] shadow-[0_10px_22px_rgba(80,40,30,0.1)] p-6 max-h-[455px] overflow-y-auto cute-scroll">
              <ul className="space-y-3">
                {hp.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Heart className="mt-2 shrink-0 w-4 h-4 text-[#C94B66] fill-[#F2B8C6]" />
                    <div className="flex-1 min-w-0">
                      <EditableText
                        value={item}
                        onChange={(v) => onUpdate((d) => { d.screen5.happyPage.items[idx] = v; })}
                        editActive={editActive}
                        as="span"
                        className="font-hand text-[24px] leading-snug text-[#632C35]"
                      />
                    </div>
                    {editActive && (
                      <RemoveItemButton
                        onClick={() => onUpdate((d) => { d.screen5.happyPage.items.splice(idx, 1); })}
                      />
                    )}
                  </li>
                ))}
              </ul>
              {editActive && (
                <AddItemButton
                  label="Add happy thing"
                  onClick={() => onUpdate((d) => { d.screen5.happyPage.items.push('Another tiny thing I adore'); })}
                />
              )}
            </div>

            {/* Right 4 Polaroids */}
            <div className="col-span-7 grid grid-cols-2 gap-6 place-items-center py-2">
              {hp.polaroids.slice(0, 4).map((pol, idx) => (
                <div
                  key={idx}
                  className={`relative bg-[#FFFDF8] p-2.5 pb-3.5 rounded-[4px] shadow-[0_12px_22px_rgba(68,28,22,0.18)] border border-[#E6D4C1] w-[248px] ${POLAROID_TILTS[idx]} hover:rotate-0 transition-transform duration-200`}
                >
                  <WashiTape
                    color={idx % 2 === 0 ? 'pink' : 'kraft'}
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-4"
                  />
                  <ImageSlot
                    data={pol}
                    editActive={editActive}
                    label={`Polaroid ${idx + 1}`}
                    className="w-full h-[160px] bg-[#F4E7DA] border border-[#E7D8C8]"
                    onEdit={() =>
                      onEditImage(
                        `Polaroid #${idx + 1}`,
                        pol,
                        DEFAULT_POLAROIDS[idx] ?? '/images/polaroid-1.svg',
                        (next) => onUpdate((d) => { d.screen5.happyPage.polaroids[idx] = next; })
                      )
                    }
                  />
                  <EditableText
                    value={pol.caption ?? ''}
                    onChange={(v) => onUpdate((d) => { d.screen5.happyPage.polaroids[idx].caption = v; })}
                    editActive={editActive}
                    as="p"
                    className="mt-2 text-center font-hand text-[20px] leading-none text-[#7A1F2E]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ----------------------- 5B: 12 LITTLE WISHES ----------------------- */
  if (view === 'wishes') {
    const wp = s.wishesPage;
    return (
      <div className="relative w-full h-full flex items-center justify-center p-8">
        <div className="relative w-[1168px] h-[636px] paper-cream paper-dots rounded-[24px] shadow-[0_24px_55px_rgba(25,10,6,0.52)] border border-[#DBC6B0] px-10 py-7 flex flex-col">
          <WashiTape color="dot" className="absolute -top-2 left-20 -rotate-6" />
          <WashiTape color="pink" className="absolute -top-2 right-20 rotate-6" />

          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => onSelectView('hub')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF8] hover:bg-[#F9DCE3] border border-[#C9A68B] text-[#7A1F2E] px-4 py-1.5 font-hand text-xl shadow-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to 3 things
            </button>

            <div className="text-center">
              <EditableText
                value={wp.title}
                onChange={(v) => onUpdate((d) => { d.screen5.wishesPage.title = v; })}
                editActive={editActive}
                as="h2"
                className="font-script text-[52px] leading-none text-[#7A1F2E]"
              />
              <EditableText
                value={wp.subtitle}
                onChange={(v) => onUpdate((d) => { d.screen5.wishesPage.subtitle = v; })}
                editActive={editActive}
                as="p"
                className="font-hand text-xl text-[#925864]"
              />
            </div>

            <WaxSeal size={50} variant="star" />
          </div>

          {/* 4x3 Grid of Monthly Wish Notes */}
          <div className="flex-1 grid grid-cols-4 gap-4 items-stretch py-1">
            {wp.months.slice(0, 12).map((m, idx) => (
              <div
                key={m.month}
                className={`relative rounded-xl border p-3.5 shadow-[0_6px_14px_rgba(78,36,24,0.1)] flex flex-col ${
                  MONTH_ACCENTS[idx % MONTH_ACCENTS.length]
                } ${idx % 3 === 0 ? '-rotate-1' : idx % 3 === 1 ? 'rotate-1' : ''}`}
              >
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-2.5 bg-[#F2B8C6]/75 rounded-xs" />
                <div className="flex items-center justify-between border-b border-dashed border-[#DFC0CA] pb-1 mb-1.5">
                  <EditableText
                    value={m.month}
                    onChange={(v) => onUpdate((d) => { d.screen5.wishesPage.months[idx].month = v; })}
                    editActive={editActive}
                    as="span"
                    className="font-display font-bold text-[15px] text-[#7A1F2E] tracking-wide"
                  />
                  <Star className="w-3.5 h-3.5 text-[#C99A4E] fill-[#F5D692]" />
                </div>
                <EditableText
                  value={m.wish}
                  onChange={(v) => onUpdate((d) => { d.screen5.wishesPage.months[idx].wish = v; })}
                  editActive={editActive}
                  as="p"
                  multiline
                  className="font-hand text-[19px] leading-[1.18] text-[#63323B] flex-1"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ----------------------- 5C: THE SWEET LETTER ----------------------- */
  const lp = s.letterPage;
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="relative w-[1168px] h-[636px] paper-cream paper-dots rounded-[24px] shadow-[0_24px_55px_rgba(25,10,6,0.52)] border border-[#DBC6B0] px-11 py-7 flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={() => onSelectView('hub')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF8] hover:bg-[#F9DCE3] border border-[#C9A68B] text-[#7A1F2E] px-4 py-1.5 font-hand text-xl shadow-sm transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to 3 things
          </button>

          <EditableText
            value={lp.title}
            onChange={(v) => onUpdate((d) => { d.screen5.letterPage.title = v; })}
            editActive={editActive}
            as="h2"
            className="font-script text-[54px] leading-none text-[#7A1F2E]"
          />

          <div className="flex items-center gap-2 rounded-sm border border-dashed border-[#C97B8D] bg-[#FFFDF8] px-3 py-1 rotate-2 shadow-xs">
            <Mail className="w-3.5 h-3.5 text-[#7A1F2E]" />
            <EditableText
              value={lp.stampText}
              onChange={(v) => onUpdate((d) => { d.screen5.letterPage.stampText = v; })}
              editActive={editActive}
              as="span"
              className="font-serif text-[10px] tracking-[0.16em] text-[#7A1F2E] font-semibold"
            />
          </div>
        </div>

        <div className="flex-1 grid grid-cols-12 gap-8 min-h-0 items-center">
          {/* LEFT — Keychain-shaped photo frame */}
          <div className="col-span-4 flex flex-col items-center justify-center">
            <div className="relative flex flex-col items-center -rotate-3 hover:rotate-0 transition-transform duration-300">
              {/* Silver keyring loop */}
              <div className="w-12 h-12 rounded-full border-[5px] border-[#C9B3A0] bg-transparent shadow-sm -mb-2 z-20" />
              {/* Chain link */}
              <div className="w-3.5 h-7 rounded-full border-[3px] border-[#B49B86] -mb-2 z-10 bg-[#FBF4E6]/30" />
              {/* Charm eyelet tab */}
              <div className="relative w-12 h-8 rounded-t-xl bg-[#F2B8C6] border-2 border-[#C88496] -mb-2 z-10 flex items-center justify-center">
                <span className="w-3.5 h-3.5 rounded-full bg-[#FBF4E6] border-2 border-[#B49B86]" />
              </div>

              {/* Keychain acrylic/cream frame body */}
              <div className="relative w-[258px] bg-gradient-to-b from-[#FFFDF9] to-[#F9ECEF] p-3.5 pb-5 rounded-[34px] border-[3px] border-[#DFB3C0] shadow-[0_18px_32px_rgba(74,28,28,0.22)] flex flex-col items-center">
                <div className="w-full h-[292px] rounded-[24px] overflow-hidden border-2 border-[#EED2DA] bg-[#F6E9DE]">
                  <ImageSlot
                    data={lp.keychainPhoto}
                    editActive={editActive}
                    label="Edit keychain"
                    className="w-full h-full"
                    onEdit={() =>
                      onEditImage('Keychain Keepsake Photo', lp.keychainPhoto, '/images/keychain.svg', (next) =>
                        onUpdate((d) => { d.screen5.letterPage.keychainPhoto = next; })
                      )
                    }
                  />
                </div>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#7A1F2E] fill-[#F2B8C6]" />
                  <EditableText
                    value={lp.keychainLabel}
                    onChange={(v) => onUpdate((d) => { d.screen5.letterPage.keychainLabel = v; })}
                    editActive={editActive}
                    as="span"
                    className="font-hand text-[22px] leading-none text-[#7A1F2E]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — From field + scrollable typewriter letter */}
          <div className="col-span-8 h-full max-h-[495px] flex flex-col rounded-2xl bg-[#FFFDF8] border border-[#DFC9B5] shadow-[0_12px_28px_rgba(68,30,22,0.12)] overflow-hidden relative">
            {/* Header ribbon */}
            <div className="flex items-center justify-between px-7 py-3.5 bg-[#FBF2E6] border-b border-dashed border-[#DCC0AC]">
              <div className="flex items-center gap-2 font-serif text-[#7A1F2E]">
                <EditableText
                  value={lp.fromLabel}
                  onChange={(v) => onUpdate((d) => { d.screen5.letterPage.fromLabel = v; })}
                  editActive={editActive}
                  as="span"
                  className="italic text-lg text-[#965C68]"
                />
                <span className="text-[#965C68]">:</span>
                <EditableText
                  value={lp.fromName}
                  onChange={(v) => onUpdate((d) => { d.screen5.letterPage.fromName = v; })}
                  editActive={editActive}
                  as="span"
                  className="font-hand text-[28px] leading-none font-bold text-[#7A1F2E]"
                />
              </div>

              <div className="flex items-center gap-2">
                {isTyping && (
                  <button
                    type="button"
                    onClick={() => setTypedCount(fullLetter.length)}
                    className="rounded-full bg-[#F9DCE3] hover:bg-[#F2B8C6] text-[#7A1F2E] px-3 py-1 text-xs font-serif font-semibold transition-colors cursor-pointer"
                  >
                    Show full letter
                  </button>
                )}
                {editActive && (
                  <button
                    type="button"
                    onClick={onOpenLetterModal}
                    className="inline-flex items-center gap-1 rounded-full bg-[#7A1F2E] hover:bg-[#93283A] text-[#FBF4E6] px-3 py-1 text-xs font-sans font-medium transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    Edit letter
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable stationery body */}
            <div
              onClick={editActive ? onOpenLetterModal : undefined}
              className={`flex-1 overflow-y-auto cute-scroll px-8 py-6 paper-lines ${
                editActive ? 'cursor-pointer hover:bg-[#FDF6EE]/60 transition-colors' : ''
              }`}
              title={editActive ? 'Click anywhere to edit the full letter' : undefined}
            >
              <EditableText
                value={lp.salutation}
                onChange={(v) => onUpdate((d) => { d.screen5.letterPage.salutation = v; })}
                editActive={editActive}
                as="p"
                className="font-script text-[42px] leading-tight text-[#7A1F2E] mb-3"
              />
              <div className="font-serif text-[20px] leading-[1.68] text-[#5B2A32] whitespace-pre-wrap">
                {visibleLetter}
                {isTyping && (
                  <span className="inline-block w-[2px] h-[20px] ml-0.5 align-middle bg-[#7A1F2E] animate-pulse" />
                )}
              </div>
            </div>

            <div className="absolute bottom-3 right-5 pointer-events-none opacity-85">
              <WaxSeal size={48} variant="heart" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

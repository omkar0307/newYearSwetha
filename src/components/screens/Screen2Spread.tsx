import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import type { ImageSlotData, ScrapbookContent } from '../../types/content';
import { EditableText } from '../common/EditableText';
import { ImageSlot } from '../common/ImageSlot';
import { NavArrowButton, SpiralBinding, WashiTape, WaxSeal } from '../common/ScrapbookChrome';

interface Screen2Props {
  content: ScrapbookContent;
  editActive: boolean;
  onUpdate: (fn: (draft: ScrapbookContent) => void) => void;
  onEditImage: (label: string, current: ImageSlotData, defaultSrc: string, apply: (next: ImageSlotData) => void) => void;
  onPrev: () => void;
  onNext: () => void;
}

const DEFAULT_STRIP_SRCS = ['/images/strip-1.svg', '/images/strip-2.svg', '/images/strip-3.svg'];

export const Screen2Spread: React.FC<Screen2Props> = ({
  content,
  editActive,
  onUpdate,
  onEditImage,
  onPrev,
  onNext,
}) => {
  const s = content.screen2;

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      {/* Notebook hardcover back */}
      <div className="relative w-[1168px] h-[636px] rounded-[24px] bg-[#6B3E2E] p-3.5 shadow-[0_24px_55px_rgba(25,10,6,0.52)] border border-[#8A5A46]">
        {/* Inner cream 2-page spread */}
        <div className="relative w-full h-full grid grid-cols-2 rounded-[14px] overflow-hidden shadow-inner">
          {/* LEFT PAGE — 3-photo strip */}
          <div className="relative paper-cream paper-dots border-r border-[#DFCCB7] px-10 py-6 flex flex-col items-center justify-center shadow-[inset_-14px_0_24px_rgba(92,50,36,0.08)]">
            <WashiTape color="kraft" className="absolute top-3 left-8 -rotate-12" />
            <WashiTape color="pink" className="absolute bottom-5 right-8 rotate-6" />

            {/* Photobooth strip */}
            <div className="relative -rotate-2 bg-[#FFFDF8] p-3.5 pb-4 rounded-[6px] shadow-[0_14px_28px_rgba(68,28,22,0.22)] border border-[#E5D3C0] w-[262px] flex flex-col gap-2.5">
              <WashiTape color="dot" className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2 w-24" />
              <div className="text-center">
                <EditableText
                  value={s.stripDate}
                  onChange={(v) => onUpdate((d) => { d.screen2.stripDate = v; })}
                  editActive={editActive}
                  as="span"
                  className="font-serif text-[11px] tracking-[0.2em] uppercase text-[#9A606B]"
                />
              </div>

              {s.photos.slice(0, 3).map((photo, idx) => (
                <div key={idx} className="relative flex flex-col">
                  <ImageSlot
                    data={photo}
                    editActive={editActive}
                    label={`Photo ${idx + 1}`}
                    className="w-full h-[126px] rounded-[2px] bg-[#F4E7DA] border border-[#E5D4C1]"
                    onEdit={() =>
                      onEditImage(
                        `Photo Strip #${idx + 1}`,
                        photo,
                        DEFAULT_STRIP_SRCS[idx] ?? '/images/strip-1.svg',
                        (next) => onUpdate((d) => { d.screen2.photos[idx] = next; })
                      )
                    }
                  />
                  <EditableText
                    value={photo.caption ?? ''}
                    onChange={(v) => onUpdate((d) => { d.screen2.photos[idx].caption = v; })}
                    editActive={editActive}
                    as="span"
                    className="mt-1 text-center font-hand text-[16px] leading-none text-[#7A1F2E]"
                  />
                </div>
              ))}

              <div className="pt-0.5 text-center border-t border-dashed border-[#E2C8B6]">
                <EditableText
                  value={s.stripFooter}
                  onChange={(v) => onUpdate((d) => { d.screen2.stripFooter = v; })}
                  editActive={editActive}
                  as="span"
                  className="font-hand text-[17px] text-[#8F525E]"
                />
              </div>
            </div>

            {/* Little heart sticker */}
            <div className="absolute bottom-14 left-12 rotate-[-16deg] text-[#E594A9]">
              <Heart className="w-9 h-9 fill-current drop-shadow-sm" />
            </div>
            <div className="absolute top-16 right-12 rotate-12 text-[#C99A4E]">
              <Sparkles className="w-7 h-7" />
            </div>
          </div>

          {/* RIGHT PAGE — Large "Happy New Year" */}
          <div className="relative paper-cream paper-lines px-14 py-10 flex flex-col items-center justify-center text-center shadow-[inset_14px_0_24px_rgba(92,50,36,0.08)]">
            <WashiTape color="pink" className="absolute top-4 right-10 rotate-12" />

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F9DCE3]/85 px-4 py-1 border border-[#E5B3C1]">
              <Heart className="w-3.5 h-3.5 text-[#7A1F2E] fill-[#7A1F2E]" />
              <EditableText
                value={s.eyebrow}
                onChange={(v) => onUpdate((d) => { d.screen2.eyebrow = v; })}
                editActive={editActive}
                as="span"
                className="font-serif italic text-sm text-[#7A1F2E]"
              />
            </div>

            <EditableText
              value={s.heading}
              onChange={(v) => onUpdate((d) => { d.screen2.heading = v; })}
              editActive={editActive}
              as="h1"
              className="font-script text-[96px] leading-[0.94] text-[#7A1F2E] drop-shadow-[0_2px_0_rgba(255,255,255,0.85)] mt-2"
            />

            <div className="my-2 flex items-center justify-center gap-5">
              <span className="h-[1.5px] w-14 bg-[#C99A4E]/70" />
              <EditableText
                value={s.year}
                onChange={(v) => onUpdate((d) => { d.screen2.year = v; })}
                editActive={editActive}
                as="span"
                className="font-display font-bold text-[62px] leading-none text-[#A32E43] tracking-wider"
              />
              <span className="h-[1.5px] w-14 bg-[#C99A4E]/70" />
            </div>

            <EditableText
              value={s.subtitle}
              onChange={(v) => onUpdate((d) => { d.screen2.subtitle = v; })}
              editActive={editActive}
              as="p"
              multiline
              className="mt-4 max-w-[390px] font-hand text-[30px] leading-[1.22] text-[#6B3A42]"
            />

            <div className="mt-8 flex items-center gap-3">
              <WaxSeal size={58} variant="heart" />
            </div>
          </div>

          {/* Center metallic spiral binding */}
          <SpiralBinding rings={11} />
        </div>

        {/* Bottom nav buttons */}
        <NavArrowButton direction="prev" onClick={onPrev} label="Back" className="absolute bottom-6 left-7 z-40" />
        <NavArrowButton direction="next" onClick={onNext} label="Turn page" className="absolute bottom-6 right-7 z-40" />
      </div>
    </div>
  );
};

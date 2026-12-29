import React from 'react';
import { Sparkles, X } from 'lucide-react';
import type { ImageSlotData, ScrapbookContent } from '../../types/content';
import { AddItemButton, RemoveItemButton } from '../common/EditableListControls';
import { EditableText } from '../common/EditableText';
import { ImageSlot } from '../common/ImageSlot';
import { NavArrowButton, SpiralBinding, WashiTape, WaxSeal } from '../common/ScrapbookChrome';

interface Screen3Props {
  content: ScrapbookContent;
  editActive: boolean;
  onUpdate: (fn: (draft: ScrapbookContent) => void) => void;
  onEditImage: (label: string, current: ImageSlotData, defaultSrc: string, apply: (next: ImageSlotData) => void) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Screen3Welcome: React.FC<Screen3Props> = ({
  content,
  editActive,
  onUpdate,
  onEditImage,
  onPrev,
  onNext,
}) => {
  const s = content.screen3;

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="relative w-[1168px] h-[636px] rounded-[24px] bg-[#6B3E2E] p-3.5 shadow-[0_24px_55px_rgba(25,10,6,0.52)] border border-[#8A5A46]">
        <div className="relative w-full h-full grid grid-cols-2 rounded-[14px] overflow-hidden shadow-inner">
          {/* LEFT PAGE — Leave Behind list */}
          <div className="relative paper-cream paper-lines px-12 py-10 flex flex-col justify-between shadow-[inset_-14px_0_24px_rgba(92,50,36,0.08)]">
            <WashiTape color="kraft" className="absolute top-3 left-10 -rotate-6" />

            <div>
              <EditableText
                value={s.leaveBehindSubtitle}
                onChange={(v) => onUpdate((d) => { d.screen3.leaveBehindSubtitle = v; })}
                editActive={editActive}
                as="p"
                className="font-hand text-2xl text-[#9B636E] mb-1"
              />
              <EditableText
                value={s.leaveBehindTitle}
                onChange={(v) => onUpdate((d) => { d.screen3.leaveBehindTitle = v; })}
                editActive={editActive}
                as="h2"
                multiline
                className="font-display font-bold text-[36px] leading-[1.12] text-[#7A1F2E] mb-5"
              />

              {/* Torn cream note sheet holding the list */}
              <div className="rounded-xl bg-[#FFFDF8]/88 border border-[#E2CEBA] shadow-[0_8px_18px_rgba(92,45,35,0.08)] px-5 py-4 max-h-[355px] overflow-y-auto cute-scroll">
                <ul className="space-y-3">
                  {s.leaveBehind.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-1.5 shrink-0 w-5 h-5 rounded-full bg-[#F9DCE3] border border-[#DF9EB0] text-[#7A1F2E] flex items-center justify-center">
                        <X className="w-3 h-3" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <EditableText
                          value={item}
                          onChange={(v) =>
                            onUpdate((d) => {
                              d.screen3.leaveBehind[idx] = v;
                            })
                          }
                          editActive={editActive}
                          as="span"
                          className={`font-hand text-[25px] leading-snug text-[#6B3A42] ${
                            editActive ? '' : 'line-through decoration-[#C97B8D]/65 decoration-2'
                          }`}
                        />
                      </div>
                      {editActive && (
                        <RemoveItemButton
                          label="Remove item"
                          onClick={() =>
                            onUpdate((d) => {
                              d.screen3.leaveBehind.splice(idx, 1);
                            })
                          }
                        />
                      )}
                    </li>
                  ))}
                </ul>

                {editActive && (
                  <AddItemButton
                    label="Add item"
                    onClick={() =>
                      onUpdate((d) => {
                        d.screen3.leaveBehind.push('One more thing to leave in 2026');
                      })
                    }
                  />
                )}
              </div>
            </div>

            <div className="h-6" />
          </div>

          {/* RIGHT PAGE — Welcome 2027 with otter */}
          <div className="relative paper-cream paper-dots px-12 py-9 flex flex-col items-center justify-center text-center shadow-[inset_14px_0_24px_rgba(92,50,36,0.08)]">
            <WashiTape color="pink" className="absolute top-3 right-12 rotate-8" />

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FBEAC7]/80 border border-[#DFBD7A] px-3.5 py-1 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#9A6A22]" />
              <EditableText
                value={s.welcomeEyebrow}
                onChange={(v) => onUpdate((d) => { d.screen3.welcomeEyebrow = v; })}
                editActive={editActive}
                as="span"
                className="font-serif italic text-sm text-[#7A1F2E]"
              />
            </div>

            <EditableText
              value={s.welcomeTitle}
              onChange={(v) => onUpdate((d) => { d.screen3.welcomeTitle = v; })}
              editActive={editActive}
              as="h2"
              className="font-script text-[74px] leading-[0.95] text-[#7A1F2E] mb-3"
            />

            {/* Otter polaroid card */}
            <div className="relative bg-[#FFFDF8] p-3.5 pb-4 rounded-xl shadow-[0_12px_26px_rgba(70,30,22,0.16)] border border-[#E5D3C0] w-[265px] mb-4 rotate-1">
              <ImageSlot
                data={s.welcomeOtter}
                editActive={editActive}
                label="Swap otter"
                className="w-full h-[215px] rounded-lg bg-[#FDF3E8]"
                onEdit={() =>
                  onEditImage('Screen 3 Otter', s.welcomeOtter, 'otter:welcome', (next) =>
                    onUpdate((d) => { d.screen3.welcomeOtter = next; })
                  )
                }
              />
              <div className="absolute -bottom-4 -right-4">
                <WaxSeal size={50} variant="star" />
              </div>
            </div>

            <EditableText
              value={s.welcomeNote}
              onChange={(v) => onUpdate((d) => { d.screen3.welcomeNote = v; })}
              editActive={editActive}
              as="p"
              multiline
              className="max-w-[390px] font-hand text-[26px] leading-snug text-[#6B3A42]"
            />
          </div>

          <SpiralBinding rings={11} />
        </div>

        <NavArrowButton direction="prev" onClick={onPrev} label="Back" className="absolute bottom-6 left-7 z-40" />
        <NavArrowButton direction="next" onClick={onNext} label="Turn page" className="absolute bottom-6 right-7 z-40" />
      </div>
    </div>
  );
};

import React from 'react';
import { Heart } from 'lucide-react';
import type { ImageSlotData, ScrapbookContent } from '../../types/content';
import { AddItemButton, RemoveItemButton } from '../common/EditableListControls';
import { EditableText } from '../common/EditableText';
import { ImageSlot } from '../common/ImageSlot';
import { NavArrowButton, SpiralBinding, WashiTape, WaxSeal } from '../common/ScrapbookChrome';

interface Screen4Props {
  content: ScrapbookContent;
  editActive: boolean;
  onUpdate: (fn: (draft: ScrapbookContent) => void) => void;
  onEditImage: (label: string, current: ImageSlotData, defaultSrc: string, apply: (next: ImageSlotData) => void) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Screen4Resolutions: React.FC<Screen4Props> = ({
  content,
  editActive,
  onUpdate,
  onEditImage,
  onPrev,
  onNext,
}) => {
  const s = content.screen4;

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="relative w-[1168px] h-[636px] rounded-[24px] bg-[#6B3E2E] p-3.5 shadow-[0_24px_55px_rgba(25,10,6,0.52)] border border-[#8A5A46]">
        <div className="relative w-full h-full grid grid-cols-2 rounded-[14px] overflow-hidden shadow-inner">
          {/* LEFT PAGE — Circle photo + "Another year, same us" */}
          <div className="relative paper-cream paper-dots px-12 py-9 flex flex-col items-center justify-center text-center shadow-[inset_-14px_0_24px_rgba(92,50,36,0.08)]">
            <WashiTape color="pink" className="absolute top-4 left-12 -rotate-12" />

            {/* Scalloped circular frame */}
            <div className="relative p-3.5 rounded-full bg-[#FFFDF8] border-2 border-dashed border-[#DF9EB0] shadow-[0_14px_28px_rgba(70,30,22,0.18)] mb-6">
              <div className="w-[295px] h-[295px] rounded-full overflow-hidden ring-4 ring-[#F9DCE3]">
                <ImageSlot
                  data={s.photo}
                  editActive={editActive}
                  label="Edit photo"
                  className="w-full h-full rounded-full bg-[#F5E7DA]"
                  onEdit={() =>
                    onEditImage('Circle Keepsake Photo', s.photo, '/images/couple-circle.svg', (next) =>
                      onUpdate((d) => { d.screen4.photo = next; })
                    )
                  }
                />
              </div>
              <div className="absolute -bottom-2 right-5">
                <WaxSeal size={52} variant="heart" />
              </div>
            </div>

            <EditableText
              value={s.heading}
              onChange={(v) => onUpdate((d) => { d.screen4.heading = v; })}
              editActive={editActive}
              as="h2"
              className="font-script text-[60px] leading-[0.98] text-[#7A1F2E] mb-2"
            />
            <EditableText
              value={s.caption}
              onChange={(v) => onUpdate((d) => { d.screen4.caption = v; })}
              editActive={editActive}
              as="p"
              multiline
              className="max-w-[360px] font-hand text-[25px] leading-snug text-[#6B3A42]"
            />
          </div>

          {/* RIGHT PAGE — Resolutions on a vintage paper scroll */}
          <div className="relative paper-cream paper-lines px-12 py-8 flex flex-col items-center justify-center shadow-[inset_14px_0_24px_rgba(92,50,36,0.08)]">
            <WashiTape color="kraft" className="absolute top-4 right-12 rotate-12" />

            {/* Paper scroll container */}
            <div className="relative w-full max-w-[430px] flex flex-col items-center">
              {/* Top scroll rod */}
              <div className="relative z-10 w-[106%] h-6 rounded-full bg-gradient-to-b from-[#E3C18D] via-[#B8864D] to-[#7D532B] shadow-[0_4px_10px_rgba(52,25,14,0.35)] flex items-center justify-between">
                <span className="-ml-2 w-5 h-7 rounded-full bg-[#6E4421] border border-[#C9A068]" />
                <span className="-mr-2 w-5 h-7 rounded-full bg-[#6E4421] border border-[#C9A068]" />
              </div>

              {/* Parchment body */}
              <div className="w-full -my-1 px-7 py-6 bg-gradient-to-b from-[#F4E4C8] via-[#FAF0DC] to-[#F1DEB9] border-x border-[#D5B78E] shadow-[0_14px_26px_rgba(68,38,18,0.2)] max-h-[410px] overflow-y-auto cute-scroll">
                <div className="text-center mb-4">
                  <EditableText
                    value={s.resolutionsTitle}
                    onChange={(v) => onUpdate((d) => { d.screen4.resolutionsTitle = v; })}
                    editActive={editActive}
                    as="h2"
                    className="font-display font-bold text-[30px] leading-tight text-[#7A1F2E]"
                  />
                  <EditableText
                    value={s.resolutionsSubtitle}
                    onChange={(v) => onUpdate((d) => { d.screen4.resolutionsSubtitle = v; })}
                    editActive={editActive}
                    as="p"
                    className="font-serif italic text-sm text-[#8F5962] mt-0.5"
                  />
                  <div className="mt-2 mx-auto h-[1px] w-24 bg-[#C99A4E]/70" />
                </div>

                <ul className="space-y-2.5">
                  {s.resolutions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Heart className="mt-2 shrink-0 w-3.5 h-3.5 text-[#A32E43] fill-[#F2B8C6]" />
                      <div className="flex-1 min-w-0">
                        <EditableText
                          value={item}
                          onChange={(v) =>
                            onUpdate((d) => {
                              d.screen4.resolutions[idx] = v;
                            })
                          }
                          editActive={editActive}
                          as="span"
                          className="font-hand text-[24px] leading-snug text-[#5D2A32]"
                        />
                      </div>
                      {editActive && (
                        <RemoveItemButton
                          label="Remove resolution"
                          onClick={() =>
                            onUpdate((d) => {
                              d.screen4.resolutions.splice(idx, 1);
                            })
                          }
                        />
                      )}
                    </li>
                  ))}
                </ul>

                {editActive && (
                  <div className="text-center mt-2">
                    <AddItemButton
                      label="Add resolution"
                      onClick={() =>
                        onUpdate((d) => {
                          d.screen4.resolutions.push('One more lovely promise for 2027');
                        })
                      }
                    />
                  </div>
                )}
              </div>

              {/* Bottom scroll rod */}
              <div className="relative z-10 w-[106%] h-6 rounded-full bg-gradient-to-b from-[#E3C18D] via-[#B8864D] to-[#7D532B] shadow-[0_6px_12px_rgba(52,25,14,0.35)] flex items-center justify-between">
                <span className="-ml-2 w-5 h-7 rounded-full bg-[#6E4421] border border-[#C9A068]" />
                <span className="-mr-2 w-5 h-7 rounded-full bg-[#6E4421] border border-[#C9A068]" />
              </div>
            </div>
          </div>

          <SpiralBinding rings={11} />
        </div>

        <NavArrowButton direction="prev" onClick={onPrev} label="Back" className="absolute bottom-6 left-7 z-40" />
        <NavArrowButton direction="next" onClick={onNext} label="Turn page" className="absolute bottom-6 right-7 z-40" />
      </div>
    </div>
  );
};

import React from 'react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import type { ImageSlotData, ScrapbookContent } from '../../types/content';
import { EditableText } from '../common/EditableText';
import { ImageSlot } from '../common/ImageSlot';
import { LaceBorderFrame, WaxSeal } from '../common/ScrapbookChrome';

interface Screen6Props {
  content: ScrapbookContent;
  editActive: boolean;
  onUpdate: (fn: (draft: ScrapbookContent) => void) => void;
  onEditImage: (label: string, current: ImageSlotData, defaultSrc: string, apply: (next: ImageSlotData) => void) => void;
  onReplay: () => void;
}

export const Screen6Closing: React.FC<Screen6Props> = ({
  content,
  editActive,
  onUpdate,
  onEditImage,
  onReplay,
}) => {
  const s = content.screen6;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <LaceBorderFrame>
        <div className="relative w-full h-full flex flex-col items-center justify-center text-center px-10">
          {/* Eyebrow ribbon */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F9DCE3] border border-[#E3AAB9] px-5 py-1.5 mb-2 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#7A1F2E]" />
            <EditableText
              value={s.eyebrow}
              onChange={(v) => onUpdate((d) => { d.screen6.eyebrow = v; })}
              editActive={editActive}
              as="span"
              className="font-serif italic text-base text-[#7A1F2E]"
            />
            <Heart className="w-3.5 h-3.5 text-[#7A1F2E] fill-[#7A1F2E]" />
          </div>

          <EditableText
            value={s.heading}
            onChange={(v) => onUpdate((d) => { d.screen6.heading = v; })}
            editActive={editActive}
            as="h1"
            className="font-script text-[86px] leading-[0.95] text-[#7A1F2E] mb-3 drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]"
          />

          {/* Cozy otter frame flanked by subtle wax seal */}
          <div className="relative mb-5">
            <div className="rounded-3xl bg-[#FFFDF8] p-3.5 shadow-[0_14px_30px_rgba(78,34,26,0.16)] border-2 border-dashed border-[#E2B9C5]">
              <ImageSlot
                data={s.otter}
                editActive={editActive}
                label="Swap otter"
                className="w-[260px] h-[200px] rounded-2xl bg-[#FDF4EA]"
                onEdit={() =>
                  onEditImage('Screen 6 Closing Otter', s.otter, 'otter:closing', (next) =>
                    onUpdate((d) => { d.screen6.otter = next; })
                  )
                }
              />
            </div>
            <div className="absolute -bottom-3 -right-4">
              <WaxSeal size={56} variant="text" label="27" />
            </div>
          </div>

          <EditableText
            value={s.message}
            onChange={(v) => onUpdate((d) => { d.screen6.message = v; })}
            editActive={editActive}
            as="p"
            multiline
            className="max-w-[660px] font-serif text-[23px] leading-[1.52] text-[#632D36] mb-3"
          />

          <EditableText
            value={s.signature}
            onChange={(v) => onUpdate((d) => { d.screen6.signature = v; })}
            editActive={editActive}
            as="p"
            className="font-hand text-[34px] leading-none text-[#7A1F2E] mb-6"
          />

          <button
            type="button"
            onClick={onReplay}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#7A1F2E] hover:bg-[#93283A] text-[#FBF4E6] px-8 py-3 font-hand text-[28px] leading-none shadow-[0_10px_22px_rgba(122,31,46,0.32)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 transition-transform duration-500 group-hover:-rotate-180" />
            <EditableText
              value={s.replayText}
              onChange={(v) => onUpdate((d) => { d.screen6.replayText = v; })}
              editActive={editActive}
              as="span"
            />
          </button>
        </div>
      </LaceBorderFrame>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { ImageSlotData, ScrapbookContent } from '../../types/content';
import { EditableText } from '../common/EditableText';
import { ImageSlot } from '../common/ImageSlot';
import { WashiTape, WaxSeal } from '../common/ScrapbookChrome';

interface Screen1Props {
  content: ScrapbookContent;
  editActive: boolean;
  onUpdate: (fn: (draft: ScrapbookContent) => void) => void;
  onEditImage: (label: string, current: ImageSlotData, defaultSrc: string, apply: (next: ImageSlotData) => void) => void;
  onNext: () => void;
}

function parseLocalTarget(dateStr: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(dateStr.trim());
  if (m) {
    return new Date(
      Number(m[1]),
      Number(m[2]) - 1,
      Number(m[3]),
      Number(m[4]),
      Number(m[5]),
      Number(m[6] ?? '0')
    ).getTime();
  }
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? new Date(2027, 0, 1, 0, 0, 0).getTime() : parsed;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, arrived: false };
}

export const Screen1Countdown: React.FC<Screen1Props> = ({
  content,
  editActive,
  onUpdate,
  onEditImage,
  onNext,
}) => {
  const targetMs = parseLocalTarget(content.meta.targetDate);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft(targetMs));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetMs));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const pad = (n: number) => String(n).padStart(2, '0');
  const s = content.screen1;

  const units = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: pad(timeLeft.hours) },
    { label: 'Minutes', value: pad(timeLeft.minutes) },
    { label: 'Seconds', value: pad(timeLeft.seconds) },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center p-9">
      {/* Layered tilted backing sheets */}
      <div
        aria-hidden="true"
        className="absolute w-[1130px] h-[615px] rounded-[24px] bg-[#E8C9D2]/70 -rotate-2 shadow-xl border border-[#D4A9B6]"
      />
      <div
        aria-hidden="true"
        className="absolute w-[1130px] h-[615px] rounded-[24px] bg-[#E6D4BC]/90 rotate-1 shadow-xl"
      />

      {/* Main cream torn-paper cover card */}
      <div className="relative w-[1120px] h-[608px] paper-cream paper-dots rounded-[22px] shadow-[0_22px_50px_rgba(32,14,10,0.45)] border border-[#DBC6B0] flex items-center justify-between px-14 py-10 overflow-hidden">
        {/* Corner washi tapes */}
        <WashiTape color="pink" className="absolute -top-2 left-10 -rotate-12" />
        <WashiTape color="dot" className="absolute -top-2 right-12 rotate-12" />
        <WashiTape color="kraft" className="absolute -bottom-2 left-14 rotate-6" />

        {/* Subtle inner dashed border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[16px] border border-dashed border-[#C99EA9]/60"
        />

        {/* Top-right wax seal */}
        <div className="absolute top-6 right-8">
          <WaxSeal size={60} variant="text" label="27" />
        </div>

        {/* Left side: Countdown content */}
        <div className="relative z-10 flex-1 pr-6 flex flex-col items-start justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F9DCE3]/80 border border-[#E4AEBE] px-4 py-1 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#7A1F2E]" />
            <EditableText
              value={s.eyebrow}
              onChange={(v) => onUpdate((d) => { d.screen1.eyebrow = v; })}
              editActive={editActive}
              as="span"
              className="font-serif italic text-sm tracking-wide text-[#7A1F2E]"
            />
          </div>

          <EditableText
            value={s.heading}
            onChange={(v) => onUpdate((d) => { d.screen1.heading = v; })}
            editActive={editActive}
            as="h1"
            className="font-script text-[84px] leading-[0.95] text-[#7A1F2E] drop-shadow-[0_1px_0_rgba(255,255,255,0.8)] mb-3"
          />

          <EditableText
            value={s.teaser}
            onChange={(v) => onUpdate((d) => { d.screen1.teaser = v; })}
            editActive={editActive}
            as="p"
            multiline
            className="font-hand text-[28px] leading-snug text-[#6B3A42] max-w-[540px] mb-7"
          />

          {/* Countdown stamp cards */}
          {timeLeft.arrived ? (
            <div className="mb-7 rounded-2xl bg-[#FFFDF8] border-2 border-dashed border-[#C94B66] px-7 py-5 shadow-md">
              <EditableText
                value={s.arrivedMessage}
                onChange={(v) => onUpdate((d) => { d.screen1.arrivedMessage = v; })}
                editActive={editActive}
                as="p"
                className="font-serif font-semibold italic text-2xl text-[#7A1F2E]"
              />
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-4 mb-8 w-full max-w-[560px]">
              {units.map((u, i) => (
                <div
                  key={u.label}
                  className={`relative rounded-xl bg-[#FFFDF8] border border-[#DFC9B4] shadow-[0_6px_14px_rgba(92,45,35,0.12)] py-4 px-2 flex flex-col items-center justify-center ${
                    i % 2 === 0 ? '-rotate-1' : 'rotate-1'
                  }`}
                >
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-2.5 rounded-xs bg-[#F2B8C6]/75" />
                  <span className="font-display font-bold text-[46px] leading-none text-[#7A1F2E] tabular-nums">
                    {u.value}
                  </span>
                  <span className="mt-1.5 font-hand text-[20px] leading-none text-[#8F5560]">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Always-working Let's Go button */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onNext}
              className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#7A1F2E] hover:bg-[#91283A] text-[#FBF4E6] px-9 py-3.5 font-serif text-xl font-semibold tracking-wide shadow-[0_10px_22px_rgba(122,31,46,0.34)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <EditableText
                value={s.buttonText}
                onChange={(v) => onUpdate((d) => { d.screen1.buttonText = v; })}
                editActive={editActive}
                as="span"
                className="font-hand text-[30px] leading-none font-bold"
              />
              {!editActive && (
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              )}
            </button>
            <span className="font-hand text-xl text-[#9B636E] hidden sm:inline">
              (open me early if you want!)
            </span>
          </div>
        </div>

        {/* Right side: Cute otter polaroid illustration */}
        <div className="relative z-10 w-[360px] shrink-0 flex flex-col items-center justify-center">
          <div className="relative w-[330px] bg-[#FFFDF8] p-4 pb-10 rounded-md shadow-[0_16px_30px_rgba(70,30,22,0.22)] border border-[#E5D4C1] rotate-2">
            <WashiTape color="pink" className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-3 w-28" />
            <ImageSlot
              data={s.otter}
              editActive={editActive}
              label="Swap otter"
              className="w-full h-[300px] rounded-sm bg-[#FBF2E6]"
              onEdit={() =>
                onEditImage('Screen 1 Otter', s.otter, 'otter:party', (next) =>
                  onUpdate((d) => { d.screen1.otter = next; })
                )
              }
            />
            <p className="mt-3 text-center font-hand text-[26px] leading-none text-[#7A1F2E]">
              countdown buddy • 2027
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

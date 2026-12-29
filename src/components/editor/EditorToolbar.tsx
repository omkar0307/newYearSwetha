import React, { useState } from 'react';
import { Calendar, CheckCircle2, Download, Eye, EyeOff, Loader2, Pencil, RotateCcw } from 'lucide-react';
import type { ScreenId } from '../../types/content';

interface EditorToolbarProps {
  currentScreen: ScreenId;
  onJump: (screen: ScreenId) => void;
  targetDate: string;
  onChangeTargetDate: (next: string) => void;
  showOutlines: boolean;
  onToggleOutlines: () => void;
  saveStatus: 'saved' | 'saving';
  onExportZip: () => Promise<void>;
  onResetDraft: () => Promise<void>;
  exportNote: string | null;
}

const SCREENS: Array<{ id: ScreenId; label: string }> = [
  { id: '1', label: '1' },
  { id: '2', label: '2' },
  { id: '3', label: '3' },
  { id: '4', label: '4' },
  { id: '5', label: '5' },
  { id: '5a', label: '5a' },
  { id: '5b', label: '5b' },
  { id: '5c', label: '5c' },
  { id: '6', label: '6' },
];

export const EditorToolbar: React.FC<EditorToolbarProps> = ({
  currentScreen,
  onJump,
  targetDate,
  onChangeTargetDate,
  showOutlines,
  onToggleOutlines,
  saveStatus,
  onExportZip,
  onResetDraft,
  exportNote,
}) => {
  const [exporting, setExporting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      await onExportZip();
    } finally {
      setExporting(false);
    }
  };

  // Ensure datetime-local value fits YYYY-MM-DDTHH:mm
  const dtValue = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(targetDate)
    ? targetDate.slice(0, 16)
    : '2027-01-01T00:00';

  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[90] w-[min(98vw,1180px)] rounded-2xl bg-[#3A2018]/94 text-[#FBF4E6] backdrop-blur-md border border-[#8E6650]/70 shadow-[0_10px_28px_rgba(18,8,4,0.55)] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-sans">
      {/* Left: Editor badge + screen switcher */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#7A1F2E] px-2.5 py-1 font-semibold text-[#FBF4E6]">
          <Pencil className="w-3 h-3" />
          Edit Mode
        </span>

        <div className="flex items-center gap-0.5 rounded-full bg-[#26140F]/80 p-0.5 border border-[#6E4D3E]/60">
          {SCREENS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onJump(s.id)}
              className={`px-2 py-0.5 rounded-full font-medium transition-colors cursor-pointer ${
                currentScreen === s.id
                  ? 'bg-[#F2B8C6] text-[#5B1723]'
                  : 'text-[#EBDCD0] hover:bg-[#4A2B20]'
              }`}
              title={`Jump to screen ${s.label}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <label className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-[#26140F]/80 px-2.5 py-0.5 border border-[#6E4D3E]/60 text-[#F3E5D8]">
          <Calendar className="w-3 h-3 text-[#F2B8C6]" />
          <input
            type="datetime-local"
            value={dtValue}
            onChange={(e) => {
              if (e.target.value) onChangeTargetDate(`${e.target.value}:00`);
            }}
            className="bg-transparent text-[11px] outline-none [color-scheme:dark]"
            aria-label="Countdown target date and time"
          />
        </label>
      </div>

      {/* Right: status + actions */}
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[#E6D4C4]">
          {saveStatus === 'saving' ? (
            <>
              <Loader2 className="w-3 h-3 animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <CheckCircle2 className="w-3 h-3 text-[#9DD4A5]" />
              Draft saved
            </>
          )}
        </span>

        <button
          type="button"
          onClick={onToggleOutlines}
          className="inline-flex items-center gap-1 rounded-full bg-[#4F2E23] hover:bg-[#623B2E] px-2.5 py-1 text-[#FBF4E6] border border-[#7E5A47] cursor-pointer"
          title="Toggle dashed edit outlines"
        >
          {showOutlines ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span className="hidden md:inline">{showOutlines ? 'Preview' : 'Edit hints'}</span>
        </button>

        {confirmReset ? (
          <div className="inline-flex items-center gap-1 rounded-full bg-[#7A1F2E]/90 px-2 py-0.5">
            <span className="text-[11px] px-1">Reset?</span>
            <button
              type="button"
              onClick={async () => {
                await onResetDraft();
                setConfirmReset(false);
              }}
              className="rounded-full bg-[#FBF4E6] text-[#7A1F2E] font-semibold px-2 py-0.5 cursor-pointer"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-full hover:bg-[#5E1622] px-1.5 py-0.5 cursor-pointer"
            >
              No
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1 rounded-full bg-[#4F2E23] hover:bg-[#623B2E] px-2.5 py-1 text-[#FBF4E6] border border-[#7E5A47] cursor-pointer"
            title="Clear local draft and reload public/content.json"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden md:inline">Reset</span>
          </button>
        )}

        <button
          type="button"
          disabled={exporting}
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B8C6] hover:bg-[#F7CCD7] disabled:opacity-70 text-[#5B1723] font-bold px-3.5 py-1 shadow-sm transition-colors cursor-pointer"
        >
          {exporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
          Export ZIP
        </button>
      </div>

      {exportNote && (
        <div className="w-full text-center text-[11px] text-[#BFE7C4] pt-0.5 border-t border-[#6E4D3E]/50">
          {exportNote}
        </div>
      )}
    </div>
  );
};

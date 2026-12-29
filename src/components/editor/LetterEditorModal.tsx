import React, { useState } from 'react';
import { Check, Mail, X } from 'lucide-react';

interface LetterEditorModalProps {
  initialFromName: string;
  initialSalutation: string;
  initialBody: string;
  onSave: (next: { fromName: string; salutation: string; body: string }) => void;
  onClose: () => void;
}

export const LetterEditorModal: React.FC<LetterEditorModalProps> = ({
  initialFromName,
  initialSalutation,
  initialBody,
  onSave,
  onClose,
}) => {
  const [fromName, setFromName] = useState(initialFromName);
  const [salutation, setSalutation] = useState(initialSalutation);
  const [body, setBody] = useState(initialBody);

  return (
    <div
      className="fixed inset-0 z-[120] bg-[#2C1812]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-[#FBF4E6] border-2 border-[#C9A68B] shadow-2xl overflow-hidden text-[#5D2A32]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#F5E7D6] border-b border-[#DCC0AC]">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#7A1F2E]" />
            <h3 className="font-display font-bold text-xl text-[#7A1F2E]">Edit The Sweet Letter</h3>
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

        <div className="p-6 space-y-4 overflow-y-auto cute-scroll flex-1 font-sans text-sm">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#8A515C]">
                From (your name)
              </span>
              <input
                type="text"
                value={fromName}
                onChange={(e) => setFromName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#D4B39D] bg-[#FFFDF8] px-3 py-2 outline-none focus:border-[#7A1F2E] font-hand text-xl text-[#7A1F2E]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#8A515C]">
                Opening salutation
              </span>
              <input
                type="text"
                value={salutation}
                onChange={(e) => setSalutation(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#D4B39D] bg-[#FFFDF8] px-3 py-2 outline-none focus:border-[#7A1F2E] font-script text-2xl text-[#7A1F2E]"
              />
            </label>
          </div>

          <label className="block">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#8A515C]">
                Full Letter (line breaks are kept)
              </span>
              <span className="text-[11px] text-[#9B636E]">{body.length} characters</span>
            </div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={12}
              className="w-full rounded-xl border border-[#D4B39D] bg-[#FFFDF8] px-4 py-3 outline-none focus:border-[#7A1F2E] font-serif text-base leading-relaxed text-[#5B2A32] resize-y"
              placeholder="Write your heartfelt letter here..."
            />
          </label>
        </div>

        <div className="flex items-center justify-end gap-2 px-6 py-3.5 bg-[#F5E7D6] border-t border-[#DCC0AC]">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-1.5 text-xs font-sans font-medium text-[#7A1F2E] hover:bg-[#EBD5C1] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSave({ fromName, salutation, body });
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#7A1F2E] hover:bg-[#93283A] px-5 py-1.5 text-xs font-sans font-semibold text-[#FBF4E6] shadow-sm cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            Save Letter
          </button>
        </div>
      </div>
    </div>
  );
};

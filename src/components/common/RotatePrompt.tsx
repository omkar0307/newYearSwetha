import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { OtterIllustration } from '../otters/OtterIllustrations';

export const RotatePrompt: React.FC<{ isEditMode: boolean }> = ({ isEditMode }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || isEditMode) return null;

  return (
    <div className="rotate-prompt fixed inset-0 z-[100] hidden flex-col items-center justify-center bg-[#4A2E23] text-[#FBF4E6] p-8 text-center fabric-bg">
      <div className="max-w-xs w-full rounded-3xl bg-[#FBF4E6] text-[#7A1F2E] p-7 shadow-2xl border-2 border-dashed border-[#DFB5C0] flex flex-col items-center gap-4">
        <div className="w-24 h-24">
          <OtterIllustration variant="welcome" className="w-full h-full" />
        </div>
        <div className="w-12 h-12 rounded-2xl bg-[#F9DCE3] flex items-center justify-center animate-bounce">
          <RotateCcw className="w-6 h-6 text-[#7A1F2E]" />
        </div>
        <h2 className="font-script text-4xl leading-tight">Turn me sideways!</h2>
        <p className="font-serif text-base text-[#6B3A42] leading-relaxed">
          This scrapbook looks its absolute coziest in landscape view. Please rotate your phone for the full experience.
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="mt-1 text-xs font-serif underline underline-offset-4 text-[#8C5B63] hover:text-[#7A1F2E] cursor-pointer"
        >
          View anyway
        </button>
      </div>
    </div>
  );
};

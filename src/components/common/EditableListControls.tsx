import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export const AddItemButton: React.FC<{ onClick: () => void; label?: string }> = ({
  onClick,
  label = 'Add item',
}) => (
  <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#F9DCE3] hover:bg-[#F2B8C6] border border-[#7A1F2E]/30 px-3 py-1 text-xs font-sans font-medium text-[#7A1F2E] transition-colors cursor-pointer"
  >
    <Plus className="w-3.5 h-3.5" />
    {label}
  </button>
);

export const RemoveItemButton: React.FC<{ onClick: () => void; label?: string }> = ({
  onClick,
  label = 'Remove item',
}) => (
  <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    aria-label={label}
    title={label}
    className="shrink-0 w-6 h-6 rounded-full bg-[#FBF4E6] hover:bg-[#7A1F2E] text-[#7A1F2E] hover:text-[#FBF4E6] border border-[#7A1F2E]/30 inline-flex items-center justify-center transition-colors cursor-pointer"
  >
    <Trash2 className="w-3 h-3" />
  </button>
);

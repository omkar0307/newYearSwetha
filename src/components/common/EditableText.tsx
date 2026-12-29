import React, { useEffect, useRef, useState } from 'react';
import { Pencil } from 'lucide-react';

interface EditableTextProps {
  value: string;
  onChange: (next: string) => void;
  editActive: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  placeholder?: string;
  multiline?: boolean;
  /** If true, clicking opens an external modal handler (great for long letters) */
  onOpenModal?: () => void;
  displayText?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  editActive,
  as: Tag = 'span',
  className = '',
  placeholder = 'Click to edit...',
  multiline = false,
  onOpenModal,
  displayText,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!editing) setDraft(value);
  }, [value, editing]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  if (!editActive) {
    return <Tag className={className}>{displayText ?? value}</Tag>;
  }

  const commit = () => {
    setEditing(false);
    if (draft !== value) onChange(draft);
  };

  if (editing) {
    if (multiline) {
      return (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === 'Escape') {
              setDraft(value);
              setEditing(false);
            }
          }}
          rows={Math.max(2, draft.split('\n').length)}
          onClick={(e) => e.stopPropagation()}
          className={`w-full rounded-md bg-[#FFFDF8]/95 border border-[#7A1F2E] px-2 py-1 text-[#6E1D2A] shadow-sm outline-none resize-y ${className}`}
          style={{ font: 'inherit', textAlign: 'inherit' }}
        />
      );
    }

    return (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === 'Enter') {
            commit();
          } else if (e.key === 'Escape') {
            setDraft(value);
            setEditing(false);
          }
        }}
        onClick={(e) => e.stopPropagation()}
        className={`min-w-[80px] rounded-md bg-[#FFFDF8]/95 border border-[#7A1F2E] px-2 py-0.5 text-[#6E1D2A] shadow-sm outline-none ${className}`}
        style={{ font: 'inherit', textAlign: 'inherit', width: '100%', maxWidth: '100%' }}
      />
    );
  }

  const handleStartEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onOpenModal) {
      onOpenModal();
    } else {
      setEditing(true);
    }
  };

  return (
    <Tag
      onClick={handleStartEdit}
      title={onOpenModal ? 'Click to edit letter' : 'Click to edit text'}
      className={`group/txt relative cursor-pointer rounded-sm outline-1 outline-dashed outline-[#7A1F2E]/35 hover:outline-[#7A1F2E] hover:bg-[#F9DCE3]/25 transition-all ${className}`}
    >
      {displayText ?? (value || <span className="opacity-50 italic">{placeholder}</span>)}
      <span className="pointer-events-none opacity-0 group-hover/txt:opacity-100 transition-opacity absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-[#7A1F2E] text-[#FBF4E6] flex items-center justify-center shadow-sm z-20">
        <Pencil className="w-2.5 h-2.5" />
      </span>
    </Tag>
  );
};

import React, { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import {
  DEFAULT_CROP,
  extractIdbId,
  isIdbImage,
  parseOtterVariant,
  type ImageSlotData,
} from '../../types/content';
import { getImageRecord } from '../../utils/storage';
import { OtterIllustration } from '../otters/OtterIllustrations';

interface ImageSlotProps {
  data: ImageSlotData;
  className?: string;
  imgClassName?: string;
  editActive?: boolean;
  onEdit?: () => void;
  /** Keep otter SVGs contained neatly rather than cropped unless zoomed */
  containOtter?: boolean;
  label?: string;
}

export function useResolvedImageSrc(src: string | undefined): string {
  const [resolved, setResolved] = useState<string>(() => {
    if (!src || parseOtterVariant(src) || isIdbImage(src)) return '';
    return src;
  });

  useEffect(() => {
    let active = true;
    let objectUrl = '';

    if (!src || parseOtterVariant(src)) {
      setResolved('');
      return;
    }

    if (isIdbImage(src)) {
      const id = extractIdbId(src);
      getImageRecord(id)
        .then((rec) => {
          if (!active) return;
          if (rec) {
            objectUrl = URL.createObjectURL(rec.blob);
            setResolved(objectUrl);
          } else {
            setResolved('');
          }
        })
        .catch(() => {
          if (active) setResolved('');
        });
    } else {
      setResolved(src);
    }

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src]);

  return resolved;
}

export const ImageSlot: React.FC<ImageSlotProps> = ({
  data,
  className = '',
  imgClassName = '',
  editActive = false,
  onEdit,
  containOtter = true,
  label = 'Edit image',
}) => {
  const otterVariant = parseOtterVariant(data.src);
  const resolvedSrc = useResolvedImageSrc(data.src);
  const crop = data.crop ?? DEFAULT_CROP;
  const x = Number.isFinite(crop.x) ? crop.x : 50;
  const y = Number.isFinite(crop.y) ? crop.y : 50;
  const zoom = Number.isFinite(crop.zoom) ? Math.max(1, crop.zoom) : 1;

  const transformStyle: React.CSSProperties = {
    objectPosition: `${x}% ${y}%`,
    transformOrigin: `${x}% ${y}%`,
    transform: zoom !== 1 ? `scale(${zoom})` : undefined,
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!editActive || !onEdit) return;
    e.preventDefault();
    e.stopPropagation();
    onEdit();
  };

  return (
    <div
      className={`relative overflow-hidden ${editActive ? 'group/img cursor-pointer ring-2 ring-dashed ring-[#7A1F2E]/45 hover:ring-[#7A1F2E] transition-all' : ''} ${className}`}
      onClick={handleClick}
      role={editActive ? 'button' : undefined}
      tabIndex={editActive ? 0 : undefined}
      onKeyDown={
        editActive && onEdit
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                onEdit();
              }
            }
          : undefined
      }
      title={editActive ? `Click to change or crop (${data.alt})` : undefined}
    >
      {otterVariant ? (
        <div
          className={`w-full h-full flex items-center justify-center ${containOtter ? '' : 'scale-110'} ${imgClassName}`}
          style={{
            transformOrigin: `${x}% ${y}%`,
            transform: zoom !== 1 ? `scale(${zoom})` : undefined,
          }}
        >
          <OtterIllustration variant={otterVariant} className="w-full h-full" />
        </div>
      ) : resolvedSrc ? (
        <img
          src={resolvedSrc}
          alt={data.alt}
          className={`w-full h-full object-cover select-none ${imgClassName}`}
          style={transformStyle}
          draggable={false}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#F3E5D8] text-[#8C5B63] text-xs font-serif p-2 text-center">
          <Camera className="w-5 h-5 mb-1 opacity-60" />
          <span>No image</span>
        </div>
      )}

      {editActive && (
        <span className="pointer-events-none opacity-0 group-hover/img:opacity-100 transition-opacity absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded-full bg-[#7A1F2E] text-[#FBF4E6] px-2.5 py-1 text-[10px] font-sans font-medium shadow-md z-20 whitespace-nowrap">
          <Camera className="w-3 h-3" />
          {label}
        </span>
      )}
    </div>
  );
};

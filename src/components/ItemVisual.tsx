import React, { useState } from 'react';
import { ArtworkVariant } from '../types/bakery';

interface ItemVisualProps {
  imageUrl?: string;
  artworkVariant: ArtworkVariant;
  name: string;
  className?: string;
}

function CraftArtworkSvg({ variant }: { variant: ArtworkVariant }) {
  const stroke = '#234235';
  const mutedStroke = '#8C8478';

  switch (variant) {
    case 'rye':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" fill="none" aria-hidden="true">
          <rect x="28" y="34" width="104" height="54" rx="8" stroke={stroke} strokeWidth="1.75" />
          <path d="M36 48C56 40 104 40 124 48" stroke={stroke} strokeWidth="1.5" />
          <circle cx="56" cy="60" r="1.8" fill={mutedStroke} />
          <circle cx="74" cy="54" r="1.8" fill={mutedStroke} />
          <circle cx="90" cy="64" r="1.8" fill={mutedStroke} />
          <circle cx="106" cy="57" r="1.8" fill={mutedStroke} />
          <circle cx="66" cy="72" r="1.8" fill={mutedStroke} />
          <circle cx="96" cy="73" r="1.8" fill={mutedStroke} />
          <line x1="22" y1="96" x2="138" y2="96" stroke={mutedStroke} strokeWidth="1" />
        </svg>
      );
    case 'baguette':
      return (
        <svg viewBox="0 0 160 120" className="w-36 h-24" fill="none" aria-hidden="true">
          <path
            d="M22 78C46 50 112 30 138 42C143 45 140 54 132 58C104 72 52 88 26 88C20 88 18 83 22 78Z"
            stroke={stroke}
            strokeWidth="1.75"
          />
          <path d="M46 66L58 55" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M72 56L84 46" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M98 48L110 39" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="96" x2="140" y2="96" stroke={mutedStroke} strokeWidth="1" />
        </svg>
      );
    case 'kouign':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" fill="none" aria-hidden="true">
          <circle cx="80" cy="58" r="28" stroke={stroke} strokeWidth="1.75" />
          <path
            d="M80 34C92 40 98 52 94 64C90 76 74 82 64 74C54 66 56 50 68 46C76 44 82 50 80 58"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line x1="28" y1="96" x2="132" y2="96" stroke={mutedStroke} strokeWidth="1" />
        </svg>
      );
    case 'tartine':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" fill="none" aria-hidden="true">
          <path
            d="M28 56C28 42 46 34 80 34C114 34 132 42 132 56L126 78C124 84 118 86 112 86H48C42 86 36 84 34 78L28 56Z"
            stroke={stroke}
            strokeWidth="1.75"
          />
          <path d="M48 56C60 50 72 62 84 56C96 50 106 60 116 54" stroke={mutedStroke} strokeWidth="1.5" />
          <path d="M44 68C58 63 72 72 86 67C100 62 108 70 118 66" stroke={stroke} strokeWidth="1.25" />
          <line x1="24" y1="96" x2="136" y2="96" stroke={mutedStroke} strokeWidth="1" />
        </svg>
      );
    case 'espresso':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" fill="none" aria-hidden="true">
          <path
            d="M50 42H106V68C106 81 94 90 78 90C62 90 50 81 50 68V42Z"
            stroke={stroke}
            strokeWidth="1.75"
          />
          <path d="M106 48H116C121 48 124 52 124 57C124 62 121 66 116 66H106" stroke={stroke} strokeWidth="1.75" />
          <line x1="40" y1="96" x2="118" y2="96" stroke={mutedStroke} strokeWidth="1.25" />
          <path d="M68 28C68 23 72 20 72 15" stroke={mutedStroke} strokeWidth="1.25" strokeLinecap="round" />
          <path d="M84 28C84 23 88 20 88 15" stroke={mutedStroke} strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
    case 'butter':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" fill="none" aria-hidden="true">
          <rect x="48" y="36" width="64" height="54" rx="8" stroke={stroke} strokeWidth="1.75" />
          <rect x="44" y="28" width="72" height="10" rx="3" stroke={stroke} strokeWidth="1.75" />
          <line x1="58" y1="56" x2="102" y2="56" stroke={mutedStroke} strokeWidth="1.25" />
          <line x1="64" y1="66" x2="96" y2="66" stroke={mutedStroke} strokeWidth="1.25" />
          <line x1="34" y1="96" x2="126" y2="96" stroke={mutedStroke} strokeWidth="1" />
        </svg>
      );
    case 'focaccia':
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" fill="none" aria-hidden="true">
          <rect x="30" y="40" width="100" height="44" rx="6" stroke={stroke} strokeWidth="1.75" />
          <circle cx="52" cy="56" r="3" stroke={mutedStroke} strokeWidth="1.25" />
          <circle cx="80" cy="54" r="3" stroke={mutedStroke} strokeWidth="1.25" />
          <circle cx="108" cy="60" r="3" stroke={mutedStroke} strokeWidth="1.25" />
          <circle cx="64" cy="70" r="3" stroke={mutedStroke} strokeWidth="1.25" />
          <circle cx="94" cy="72" r="3" stroke={mutedStroke} strokeWidth="1.25" />
          <line x1="24" y1="96" x2="136" y2="96" stroke={mutedStroke} strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 120" className="w-32 h-24" fill="none" aria-hidden="true">
          <path
            d="M32 76C32 48 54 32 80 32C106 32 128 48 128 76H32Z"
            stroke={stroke}
            strokeWidth="1.75"
          />
          <path d="M58 42C68 50 72 60 72 72" stroke={mutedStroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M84 36C94 45 98 58 98 72" stroke={mutedStroke} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="22" y1="88" x2="138" y2="88" stroke={mutedStroke} strokeWidth="1" />
        </svg>
      );
  }
}

export const ItemVisual: React.FC<ItemVisualProps> = ({
  imageUrl,
  artworkVariant,
  name,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#EFECE5] ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#EFECE5] flex flex-col items-center justify-center p-6 ${className}`}
    >
      <CraftArtworkSvg variant={artworkVariant} />
      <span className="mt-2 text-xs tracking-wide text-[#6E675F] font-medium">
        Fresh from the Hearth
      </span>
    </div>
  );
};

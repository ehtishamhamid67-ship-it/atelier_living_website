import React from 'react';
import { ProductItem } from '../data/atelierData';

interface FurnitureIllustrationProps {
  type: ProductItem['illustrationType'];
  primaryHex: string;
  secondaryHex: string;
  dimensions: string;
}

export const FurnitureIllustration: React.FC<FurnitureIllustrationProps> = ({
  type,
  primaryHex,
  secondaryHex,
  dimensions,
}) => {
  return (
    <div className="relative w-full h-full bg-[#F7F5F0] flex flex-col justify-between p-5 select-none overflow-hidden">
      {/* Subtle architectural corner registration marks */}
      <div className="flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-[#777968]">
        <span>Studio Plate</span>
        <span className="tabular-nums">{dimensions.split('·')[0].trim()}</span>
      </div>

      {/* Bespoke architectural studio illustration */}
      <div className="flex-1 flex items-center justify-center py-2">
        <svg
          viewBox="0 0 320 200"
          className="w-full max-w-[260px] h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          fill="none"
          aria-hidden="true"
        >
          {/* Soft architectural floor plane shadow */}
          <ellipse cx="160" cy="172" rx="96" ry="9" fill="#D5D0C8" fillOpacity="0.45" />

          {type === 'lounge-chair' && (
            <g>
              {/* Back & rear legs */}
              <path
                d="M104 62L92 166M216 62L228 166"
                stroke={secondaryHex}
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Reclined cushion backrest */}
              <rect
                x="104"
                y="48"
                width="112"
                height="72"
                rx="10"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              {/* Seat cushion */}
              <path
                d="M92 114C92 108 97 104 103 104H217C223 104 228 108 228 114V128C228 134 223 138 217 138H103C97 138 92 134 92 128V114Z"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              {/* Sculpted solid oak armrests & front legs */}
              <path
                d="M84 168L92 98C93 90 100 84 108 84H116M236 168L228 98C227 90 220 84 212 84H204"
                stroke={secondaryHex}
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M84 168L92 98C93 90 100 84 108 84H116M236 168L228 98C227 90 220 84 212 84H204"
                stroke="#292824"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              {/* Cushion seam & lumbar pillow */}
              <rect
                x="122"
                y="72"
                width="76"
                height="34"
                rx="7"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.2"
              />
              <line x1="94" y1="138" x2="226" y2="138" stroke="#292824" strokeWidth="1.4" />
            </g>
          )}

          {type === 'modular-sofa' && (
            <g>
              {/* Recessed timber plinth */}
              <rect
                x="44"
                y="148"
                width="232"
                height="12"
                rx="2"
                fill={secondaryHex}
                stroke="#292824"
                strokeWidth="1.4"
              />
              {/* Left & right low arms */}
              <rect
                x="38"
                y="84"
                width="34"
                height="66"
                rx="6"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              <rect
                x="248"
                y="84"
                width="34"
                height="66"
                rx="6"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              {/* Three back cushions */}
              <rect
                x="68"
                y="68"
                width="62"
                height="50"
                rx="7"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              <rect
                x="130"
                y="68"
                width="60"
                height="50"
                rx="7"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              <rect
                x="190"
                y="68"
                width="62"
                height="50"
                rx="7"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              {/* Deep seat modules */}
              <rect
                x="68"
                y="112"
                width="92"
                height="38"
                rx="6"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              <rect
                x="160"
                y="112"
                width="92"
                height="38"
                rx="6"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              {/* Subtle throw cushion accent */}
              <rect
                x="78"
                y="86"
                width="28"
                height="28"
                rx="4"
                transform="rotate(-8 78 86)"
                fill={secondaryHex}
                fillOpacity="0.45"
                stroke="#292824"
                strokeWidth="1.2"
              />
            </g>
          )}

          {type === 'coffee-table' && (
            <g>
              {/* Twin curved solid oak plinth legs */}
              <path
                d="M84 110C84 110 80 158 92 166H118C124 156 122 110 122 110H84Z"
                fill={secondaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              <path
                d="M198 110C198 110 196 156 202 166H228C240 158 236 110 236 110H198Z"
                fill={secondaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              {/* Organic chamfered tabletop */}
              <path
                d="M46 98C46 89 62 84 160 84C258 84 274 89 274 98C274 106 258 112 160 112C62 112 46 106 46 98Z"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              {/* Soft bevel edge line */}
              <path
                d="M52 99C76 105 244 105 268 99"
                stroke="#292824"
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />
              {/* Minimalist ceramic vessel silhouette on tabletop */}
              <path
                d="M192 88C192 82 197 74 200 72V67H212V72C215 74 220 82 220 88C220 92 192 92 192 88Z"
                fill="#EEEAE2"
                stroke="#292824"
                strokeWidth="1.2"
              />
              {/* Stacked monograph books */}
              <rect
                x="98"
                y="84"
                width="46"
                height="7"
                rx="1"
                fill="#F7F5F0"
                stroke="#292824"
                strokeWidth="1.1"
              />
              <rect
                x="102"
                y="78"
                width="38"
                height="6"
                rx="1"
                fill="#D9CBB9"
                stroke="#292824"
                strokeWidth="1.1"
              />
            </g>
          )}

          {type === 'dining-chair' && (
            <g>
              {/* Tapered rear legs */}
              <path
                d="M114 58L108 168M206 58L212 168"
                stroke={primaryHex}
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              {/* Curved steam-bent crest rail */}
              <path
                d="M94 64C112 46 208 46 226 64C230 68 226 75 218 75C202 64 118 64 102 75C94 75 90 68 94 64Z"
                fill={primaryHex}
                stroke="#292824"
                strokeWidth="1.5"
              />
              {/* Sculpted vertical splats */}
              <path
                d="M144 63L140 116M176 63L180 116"
                stroke={primaryHex}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {/* Woven paper cord seat */}
              <rect
                x="104"
                y="112"
                width="112"
                height="13"
                rx="3"
                fill={secondaryHex}
                stroke="#292824"
                strokeWidth="1.4"
              />
              {/* Cord weave detail lines */}
              <path
                d="M116 112V125M132 112V125M148 112V125M164 112V125M180 112V125M196 112V125"
                stroke="#292824"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              {/* Front legs & stretchers */}
              <path
                d="M108 125L102 168M212 125L218 168"
                stroke={primaryHex}
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M108 125L102 168M212 125L218 168M114 58L108 168M206 58L212 168"
                stroke="#292824"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <line x1="106" y1="146" x2="214" y2="146" stroke="#292824" strokeWidth="1.3" />
            </g>
          )}
        </svg>
      </div>

      {/* Subtle architectural baseline scale rule */}
      <div className="flex items-center gap-2 pt-2 border-t border-[#D5D0C8]/70 text-[10px] tracking-[0.1em] uppercase text-[#777968]">
        <span>Atelier Joinery</span>
        <span aria-hidden="true">·</span>
        <span>Hand-Finished</span>
      </div>
    </div>
  );
};

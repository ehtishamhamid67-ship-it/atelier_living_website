import React from 'react';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/atelierData';
import { RevealSection } from './RevealSection';

interface JournalProps {
  onReadArticle: (article: JournalArticle) => void;
}

const EditorialPlateGraphic: React.FC<{ article: JournalArticle }> = ({ article }) => {
  const { bg, accent, ink } = article.platePalette;

  return (
    <div
      className="relative aspect-[4/3] rounded-[4px] overflow-hidden p-6 flex flex-col justify-between border border-[#D5D0C8]/75 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      style={{ backgroundColor: bg }}
    >
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em]" style={{ color: ink }}>
        <span>{article.plateNumber}</span>
        <span className="opacity-70">{article.date}</span>
      </div>

      {/* Bespoke geometric / architectural print composition */}
      <div className="flex-1 flex items-center justify-center py-2">
        <svg viewBox="0 0 260 140" className="w-full max-w-[230px] h-auto" fill="none" aria-hidden="true">
          {article.plateType === 'materials' && (
            <g>
              {/* Travertine block + oak plank + ceramic arch */}
              <rect x="28" y="34" width="84" height="82" rx="2" fill="#F7F5F0" stroke={ink} strokeWidth="1.2" />
              <rect x="64" y="20" width="96" height="68" rx="2" fill={accent} fillOpacity="0.45" stroke={ink} strokeWidth="1.2" />
              <path d="M148 116V62C148 45 162 32 179 32C196 32 210 45 210 62V116H148Z" fill="#FFFFFF" stroke={ink} strokeWidth="1.2" />
              <line x1="18" y1="116" x2="242" y2="116" stroke={ink} strokeWidth="1.1" />
            </g>
          )}
          {article.plateType === 'minimalism' && (
            <g>
              {/* Architectural sightlines & window proportion */}
              <rect x="34" y="22" width="192" height="96" stroke={ink} strokeWidth="1.2" fill="#F7F5F0" fillOpacity="0.6" />
              <line x1="116" y1="22" x2="116" y2="118" stroke={ink} strokeWidth="1.1" />
              <rect x="48" y="72" width="54" height="32" rx="2" fill={accent} fillOpacity="0.35" stroke={ink} strokeWidth="1.1" />
              <circle cx="172" cy="64" r="24" fill="#FFFFFF" stroke={ink} strokeWidth="1.2" />
              <path d="M116 98H226" stroke={ink} strokeOpacity="0.45" strokeWidth="1" />
            </g>
          )}
          {article.plateType === 'styling' && (
            <g>
              {/* Sculptural vessel + stacked monographs */}
              <rect x="42" y="88" width="92" height="14" rx="1" fill="#F7F5F0" stroke={ink} strokeWidth="1.2" />
              <rect x="52" y="74" width="72" height="14" rx="1" fill="#EEEAE2" stroke={ink} strokeWidth="1.2" />
              <path d="M156 102C156 80 166 56 176 52V40H194V52C204 56 214 80 214 102H156Z" fill="#F7F5F0" stroke={ink} strokeWidth="1.2" />
              <path d="M185 40C188 26 198 18 212 16M185 40C178 28 168 24 156 24" stroke={ink} strokeWidth="1.2" strokeLinecap="round" />
              <line x1="26" y1="102" x2="234" y2="102" stroke={ink} strokeWidth="1.1" />
            </g>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#292824]/15 text-[11px]" style={{ color: ink }}>
        <span className="uppercase tracking-[0.14em] opacity-80">Atelier Monograph</span>
        <span className="opacity-70">{article.readTime}</span>
      </div>
    </div>
  );
};

export const Journal: React.FC<JournalProps> = ({ onReadArticle }) => {
  return (
    <RevealSection
      id="journal"
      ariaLabelledBy="journal-heading"
      className="bg-[#FFFFFF] py-18 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-[540px]">
            <p className="type-eyebrow text-[#777968] mb-3">DESIGN JOURNAL</p>
            <h2 id="journal-heading" className="type-section font-normal text-[#1D1D1B]">
              Notes on Beautiful Living
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#292824]/80 max-w-[38ch]">
            Essays on natural materials, architectural proportion, and calm everyday spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {JOURNAL_ARTICLES.map((article) => (
            <article key={article.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onReadArticle(article)}
                aria-label={`Read article: ${article.title}`}
                className="text-left mb-5 rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292824]"
              >
                <EditorialPlateGraphic article={article} />
              </button>

              {/* Unboxed metadata with typographic separator */}
              <div className="flex items-center gap-2 text-[12px] text-[#777968] mb-2">
                <span className="uppercase tracking-[0.12em]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="type-subhead font-normal text-[#1D1D1B] mb-2.5 leading-snug">
                {article.title}
              </h3>

              <p className="text-[14.5px] leading-[1.6] text-[#292824]/75 mb-5">
                {article.excerpt}
              </p>

              <div className="mt-auto">
                <button
                  type="button"
                  onClick={() => onReadArticle(article)}
                  className="group/btn inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.04em] text-[#292824] hover:text-[#1D1D1B] py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292824]"
                >
                  <span>Read Article</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
};

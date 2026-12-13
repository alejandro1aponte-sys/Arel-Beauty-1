import React from 'react';
import { Search, X } from 'lucide-react';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onClearSearch: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  onSearchChange,
  onClearSearch,
}) => {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#bfa048]/25">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#781115]/80 mb-3">
            <span>Cosméticos</span>
            <span aria-hidden="true">·</span>
            <span>Skincare</span>
            <span aria-hidden="true">·</span>
            <span>Accesorios</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#781115] leading-[1.06] max-w-2xl mx-auto">
            El mejor maquillaje con{' '}
            <span className="italic text-[#bfa048] font-semibold">Arel Beauty</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#5a3b3c] max-w-xl mx-auto leading-relaxed">
            Explora nuestros productos organizados según el orden ideal de tu rutina diaria. Lleva
            al detal o aprovecha nuestros{' '}
            <strong className="font-semibold text-[#781115]">
              precios al mayor desde 3 piezas iguales
            </strong>
            .
          </p>

          <div className="mt-6 max-w-lg mx-auto">
            <div className="relative flex items-center">
              <span className="absolute left-4 text-[#781115]/70 pointer-events-none">
                <Search className="w-4 h-4" aria-hidden="true" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar productos (ej. rímel, labial, rubor, base...)"
                aria-label="Buscar productos en el catálogo"
                className="w-full pl-11 pr-11 py-3.5 rounded-full bg-[#fffafa] border border-[#bfa048]/50 text-sm text-[#2d1819] placeholder-[#9c7b7c] shadow-sm focus:outline-none focus:border-[#781115] focus:ring-2 focus:ring-[#781115]/15 transition-colors"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 w-7 h-7 rounded-full flex items-center justify-center text-[#781115] bg-[#f9eaea] hover:bg-[#781115] hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#781115]">
            <a
              href="https://instagram.com/arell_beauty"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4"
            >
              Instagram: @arell_beauty
            </a>
            <span aria-hidden="true" className="text-[#bfa048]">
              ·
            </span>
            <a
              href="https://tiktok.com/@arel_beauty"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4"
            >
              TikTok: @arel_beauty
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

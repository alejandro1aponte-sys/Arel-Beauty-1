import React, { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { ArelWordmarkLogo, ButterflyEmblem } from './BrandMark';

interface HeaderProps {
  totalItems: number;
  onOpenCart: () => void;
  onCloseDetail: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  totalItems,
  onOpenCart,
  onCloseDetail,
}) => {
  const [promoVisible, setPromoVisible] = useState(true);
  const [popKey, setPopKey] = useState(0);

  useEffect(() => {
    if (totalItems > 0) {
      setPopKey((k) => k + 1);
    }
  }, [totalItems]);

  return (
    <>
      {promoVisible && (
        <div className="bg-[#781115] text-[#f9eaea] text-xs py-1.5 px-4 flex items-center justify-center relative">
          <div className="flex items-center justify-center gap-2 pr-7 text-center leading-tight">
            <ButterflyEmblem className="w-3.5 h-3.5 text-[#bfa048] shrink-0" />
            <span>
              Ventas al Detal y al Mayor desde{' '}
              <strong className="font-semibold text-[#e7d9ad]">
                3 piezas del mismo producto
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPromoVisible(false)}
            aria-label="Cerrar aviso"
            className="absolute right-3 p-1 text-[#e7d9ad] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7d9ad] rounded"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-[#f9eaea]/95 backdrop-blur-md border-b border-[#bfa048]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          <a
            href="#top"
            onClick={onCloseDetail}
            className="flex items-center shrink-0 group whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#781115] rounded"
            aria-label="Arel Beauty Inicio"
          >
            <ArelWordmarkLogo className="h-12 sm:h-14 w-auto transition-transform duration-200 group-hover:scale-[1.03]" />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5a3b3c]"
          >
            <a
              href="#catalogo"
              onClick={onCloseDetail}
              className="hover:text-[#781115] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Catálogo
            </a>
            <a
              href="#como-comprar"
              onClick={onCloseDetail}
              className="hover:text-[#781115] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cómo comprar
            </a>
            <a
              href="#precios-mayor"
              onClick={onCloseDetail}
              className="hover:text-[#781115] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Precios mayor
            </a>
            <a
              href="#faq"
              onClick={onCloseDetail}
              className="hover:text-[#781115] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Preguntas
            </a>
            <a
              href="#nosotros"
              onClick={onCloseDetail}
              className="hover:text-[#781115] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Nosotros
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 bg-[#781115] hover:bg-[#580b0e] text-white px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781115]"
            >
              <ShoppingBag className="w-4 h-4 text-[#e7d9ad] shrink-0" aria-hidden="true" />
              <span>Mi Pedido</span>
              <span
                key={popKey}
                className={`bg-[#bfa048] text-[#2d1819] text-xs font-bold min-w-[22px] h-[22px] px-1.5 rounded-full inline-flex items-center justify-center tabular-nums ${
                  popKey > 0 ? 'badge-pop' : ''
                }`}
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

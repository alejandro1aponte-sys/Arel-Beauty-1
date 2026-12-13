import React from 'react';
import {
  Product,
  formatUSD,
  getCleanProductName,
  getPricingMeta,
  isProductOutOfStock,
} from '../data/catalog';

interface ProductCardProps {
  product: Product;
  qty: number;
  onOpenDetail: (id: number) => void;
  onAdd: (id: number) => void;
  onUpdateQty: (id: number, delta: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  qty,
  onOpenDetail,
  onAdd,
  onUpdateQty,
}) => {
  const { granMayor } = getPricingMeta(product);
  const outOfStock = isProductOutOfStock(product);
  const cleanName = getCleanProductName(product.name);

  return (
    <article
      onClick={() => onOpenDetail(product.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenDetail(product.id);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalle de ${cleanName}`}
      className={`bg-[#fffafa] rounded-2xl border border-[#bfa048]/35 hover:border-[#781115]/50 flex flex-col justify-between p-3.5 sm:p-4 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781115] ${
        outOfStock ? 'opacity-75 hover:opacity-90' : ''
      }`}
    >
      <div>
        <div
          className={`w-full aspect-square rounded-2xl bg-[#f7ecec] border-2 border-dashed border-[#bfa048]/60 p-1.5 flex items-center justify-center overflow-hidden ${
            outOfStock ? 'grayscale-[35%] opacity-75' : ''
          }`}
        >
          <div className="w-full h-full rounded-xl bg-[#fffafa] border border-[#bfa048]/25 flex flex-col items-center justify-center text-center px-2 select-none overflow-hidden">
            {product.img ? (
              <img
                src={product.img}
                alt={cleanName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <>
                <span className="text-[11px] font-semibold text-[#781115]/80">
                  Espacio para imagen
                </span>
                <span className="text-[10px] text-[#7a5b5c] mt-0.5">img</span>
              </>
            )}
          </div>
        </div>

        <div className="mt-3">
          <p className="text-[11px] text-[#7a5b5c] font-medium truncate">
            {product.brand || 'Arel Beauty'}
          </p>
          {outOfStock && (
            <p className="text-xs font-medium text-[#8c7a7b] mt-0.5">
              Agotado
            </p>
          )}
          <h3 className="font-sans text-sm sm:text-[15px] font-bold text-[#2d1819] leading-snug mt-0.5">
            {cleanName}
          </h3>
        </div>

        <div className="mt-3 tabular-nums">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#781115]">
            AL DETAL
          </p>
          <p className="text-lg sm:text-xl font-bold text-[#781115] leading-tight">
            {formatUSD(product.retailPrice)}
          </p>
          <p className="text-[11px] text-[#7a5b5c] mt-0.5">
            Al mayor {formatUSD(product.wholesalePrice)}
          </p>
          {typeof product.granMayorPrice === 'number' && (
            <p className="text-[11px] text-[#7a5b5c]">
              Gran mayor {formatUSD(granMayor)}
            </p>
          )}
        </div>
      </div>

      <div
        className="mt-3.5 pt-2.5 border-t border-[#bfa048]/20"
        onClick={(e) => e.stopPropagation()}
      >
        {qty === 0 ? (
          <button
            type="button"
            onClick={() => onAdd(product.id)}
            className="w-full py-2 min-h-[38px] rounded-xl bg-[#781115] hover:bg-[#580b0e] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            + Agregar
          </button>
        ) : (
          <div className="flex items-center justify-between bg-[#f9eaea] border border-[#781115]/30 rounded-xl p-1 tabular-nums">
            <button
              type="button"
              onClick={() => onUpdateQty(product.id, -1)}
              aria-label={`Restar unidad de ${cleanName}`}
              className="w-7 h-7 rounded-lg bg-white text-[#781115] font-bold hover:bg-[#781115] hover:text-white transition-colors"
            >
              −
            </button>
            <div className="text-center leading-tight">
              <span className="text-xs sm:text-sm font-bold text-[#781115]">
                {qty}
              </span>
              {qty >= 3 && (
                <span className="block text-[10px] font-bold text-emerald-700">
                  ¡Mayor!
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onUpdateQty(product.id, 1)}
              aria-label={`Sumar unidad de ${cleanName}`}
              className="w-7 h-7 rounded-lg bg-[#781115] text-white font-bold hover:bg-[#580b0e] transition-colors"
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  );
};

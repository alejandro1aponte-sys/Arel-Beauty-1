import React, { useEffect, useState } from 'react';
import {
  CreditCard,
  MessageCircle,
  Package,
  ShoppingBag,
  Video,
} from 'lucide-react';
import {
  CategoryId,
  Product,
  categories,
  formatUSD,
  getCleanProductName,
  getPricingMeta,
  isProductOutOfStock,
  products,
} from '../data/catalog';
import { ButterflyEmblem } from './BrandMark';

interface ProductDetailViewProps {
  product: Product;
  initialQtyInCart: number;
  selectedAdvisorPhone: string;
  onClose: () => void;
  onGoToCategory: (catId: CategoryId) => void;
  onOpenProduct: (id: number) => void;
  onAddQuantity: (id: number, qty: number) => void;
  onGoToFaq: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  initialQtyInCart,
  selectedAdvisorPhone,
  onClose,
  onGoToCategory,
  onOpenProduct,
  onAddQuantity,
  onGoToFaq,
}) => {
  const [selectedQty, setSelectedQty] = useState<number>(
    initialQtyInCart > 0 ? initialQtyInCart : 1
  );
  const [addedFeedback, setAddedFeedback] = useState<number | null>(null);

  useEffect(() => {
    setSelectedQty(initialQtyInCart > 0 ? initialQtyInCart : 1);
    setAddedFeedback(null);
  }, [product.id, initialQtyInCart]);

  const catObj =
    categories.find((c) => c.id === product.category) || categories[0];
  const { granMayor, resale } = getPricingMeta(product);
  const outOfStock = isProductOutOfStock(product);
  const cleanName = getCleanProductName(product.name);

  const questionText = `¡Hola Arel Beauty! Tengo una duda sobre: *${cleanName}* ✨`;
  const waQuestionHref = `https://wa.me/${selectedAdvisorPhone}?text=${encodeURIComponent(
    questionText
  )}`;

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    onAddQuantity(product.id, selectedQty);
    setAddedFeedback(selectedQty);
    window.setTimeout(() => {
      setAddedFeedback(null);
    }, 1400);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <nav
        aria-label="Ruta del producto"
        className="flex items-center gap-2 text-xs font-medium text-[#6b4849] mb-6"
      >
        <button
          type="button"
          onClick={onClose}
          className="hover:text-[#781115] hover:underline underline-offset-4 inline-flex items-center gap-1 font-semibold text-[#781115] whitespace-nowrap"
        >
          <span aria-hidden="true">←</span>
          <span>Catálogo</span>
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onGoToCategory(product.category)}
          className="hover:text-[#781115] hover:underline underline-offset-4 truncate"
        >
          Todo {catObj.shortName.toLowerCase()}
        </button>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="md:col-span-5 md:sticky md:top-24">
          <div className="aspect-[4/5] w-full rounded-3xl bg-[#fffafa] border border-[#bfa048]/35 overflow-hidden shadow-sm flex items-center justify-center relative">
            {product.img ? (
              <img
                src={product.img}
                alt={cleanName}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${
                  outOfStock ? 'grayscale-[30%] opacity-75' : ''
                }`}
              />
            ) : (
              <div className="text-center p-6 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#f9eaea] border border-[#bfa048]/40 flex items-center justify-center mb-3">
                  <ButterflyEmblem className="w-8 h-8 text-[#bfa048]" />
                </div>
                <p className="font-serif-brand text-xl font-bold text-[#781115]">
                  Foto del producto
                </p>
                <p className="text-xs text-[#6b4849] mt-1 max-w-[220px]">
                  Espacio listo para agregar la imagen real de este artículo.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="text-xs font-semibold text-[#6b4849] mb-1">
            {product.brand || 'Arel Beauty'}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#781115] leading-[1.1]">
            {cleanName}
          </h1>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="text-3xl sm:text-4xl font-bold text-[#781115]">
                {formatUSD(product.wholesalePrice)}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#781115]/80">
                Al mayor
              </span>
            </div>
            <span
              className={`text-xs font-semibold ${
                outOfStock ? 'text-[#781115]' : 'text-emerald-800'
              }`}
            >
              {outOfStock ? 'Agotado' : 'Disponible'}
            </span>
          </div>

          <p className="text-xs text-[#6b4849] mt-1 tabular-nums">
            Gran mayor {formatUSD(granMayor)} · en pedidos desde $300
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3.5 tabular-nums">
            <div className="inline-flex items-center bg-[#fffafa] border border-[#bfa048]/45 rounded-full p-1">
              <button
                type="button"
                onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                aria-label="Disminuir cantidad"
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-[#781115] hover:bg-[#f9eaea] transition-colors"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-bold text-[#2d1819]">
                {selectedQty}
              </span>
              <button
                type="button"
                onClick={() => setSelectedQty((q) => q + 1)}
                aria-label="Aumentar cantidad"
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-[#781115] hover:bg-[#f9eaea] transition-colors"
              >
                +
              </button>
            </div>
            <span className="text-xs text-[#5a3b3c] font-medium">
              Desde 3 unidades: {formatUSD(product.wholesalePrice)} c/u.
            </span>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full py-3.5 px-6 min-h-[44px] rounded-full bg-[#640f24] hover:bg-[#4e0b1b] text-white text-sm font-bold shadow-sm flex items-center justify-center gap-2.5 transition-colors"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {addedFeedback !== null
                  ? `¡Agregado (${addedFeedback}) al carrito!`
                  : 'Agregar al carrito'}
              </span>
            </button>
          </div>

          <div className="mt-5 pt-4 border-t border-[#bfa048]/25 space-y-2.5 text-xs text-[#5a3b3c]">
            <div className="flex items-start gap-2.5">
              <CreditCard
                className="w-4 h-4 text-[#781115] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Pagas por WhatsApp: Pago Móvil, Transferencia, Divisa, Binance o
                Zelle.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Package
                className="w-4 h-4 text-[#781115] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Retiro gratis en la tienda, delivery o envío nacional por Zoom o
                MRW.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <MessageCircle
                className="w-4 h-4 text-[#781115] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <a
                href={waQuestionHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2d1819] underline underline-offset-4 hover:text-[#781115]"
              >
                ¿Dudas? Pregúntanos por WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-7">
            <h2 className="text-xl sm:text-2xl font-bold text-[#781115] mb-3">
              Precios según cuánto lleves
            </h2>
            <div className="bg-[#fffafa] rounded-2xl border border-[#bfa048]/30 divide-y divide-[#bfa048]/20 px-4 sm:px-5 tabular-nums">
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#2d1819]">
                    Detal
                  </p>
                  <p className="text-[11px] text-[#6b4849]">1 a 2 unidades</p>
                </div>
                <span className="text-base sm:text-lg font-bold text-[#781115]">
                  {formatUSD(product.retailPrice)}
                </span>
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#2d1819]">
                    Al mayor
                  </p>
                  <p className="text-[11px] text-[#6b4849]">
                    Desde 3 unidades de este producto, o carrito de $30,00 al
                    mayor
                  </p>
                </div>
                <span className="text-base sm:text-lg font-bold text-[#781115]">
                  {formatUSD(product.wholesalePrice)}
                </span>
              </div>

              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#2d1819]">
                    Al gran mayor
                  </p>
                  <p className="text-[11px] text-[#6b4849]">
                    Carrito de $300,00 al gran mayor
                  </p>
                </div>
                <span className="text-base sm:text-lg font-bold text-[#781115]">
                  {formatUSD(granMayor)}
                </span>
              </div>

              <div className="py-2.5">
                <p className="text-xs text-[#6b4849]">
                  Precio sugerido de reventa: {formatUSD(resale)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7">
            <h2 className="text-xl sm:text-2xl font-bold text-[#781115] mb-2">
              Descripción
            </h2>
            <p className="text-xs sm:text-sm text-[#5a3b3c] leading-relaxed">
              {product.desc}
            </p>
          </div>

          <div className="mt-6 bg-[#fffafa] rounded-2xl border border-[#bfa048]/30 p-4 flex items-start gap-3 text-xs text-[#5a3b3c]">
            <Video
              className="w-4 h-4 text-[#781115] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              Graba un video sin cortes al abrir tu paquete: es obligatorio para
              la garantía, y tienes 48 horas para reportar.{' '}
              <button
                type="button"
                onClick={onGoToFaq}
                className="font-bold text-[#2d1819] underline underline-offset-4 hover:text-[#781115]"
              >
                Ver la política
              </button>
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#bfa048]/30">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#781115] mb-6">
            Más de todo {catObj.shortName.toLowerCase()}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {related.map((rel) => {
              const relMeta = getPricingMeta(rel);
              const relOutOfStock = isProductOutOfStock(rel);
              const relCleanName = getCleanProductName(rel.name);
              return (
                <article
                  key={rel.id}
                  onClick={() => onOpenProduct(rel.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenProduct(rel.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  className={`bg-[#fffafa] rounded-2xl border border-[#bfa048]/30 hover:border-[#781115]/50 overflow-hidden cursor-pointer transition-all flex flex-col justify-between ${
                    relOutOfStock ? 'opacity-75 hover:opacity-90' : ''
                  }`}
                >
                  <div>
                    <div
                      className={`aspect-square w-full bg-[#f3e3e4] border-b border-[#bfa048]/20 flex items-center justify-center p-4 overflow-hidden ${
                        relOutOfStock ? 'grayscale-[35%] opacity-75' : ''
                      }`}
                    >
                      {rel.img ? (
                        <img
                          src={rel.img}
                          alt={relCleanName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ButterflyEmblem className="w-10 h-10 text-[#bfa048]/80" />
                      )}
                    </div>
                    <div className="p-3.5">
                      <p className="text-[11px] text-[#6b4849] font-medium">
                        {rel.brand || 'Arel Beauty'}
                      </p>
                      {relOutOfStock && (
                        <p className="text-xs font-medium text-[#8c7a7b] mt-0.5">
                          Agotado
                        </p>
                      )}
                      <h3 className="text-xs sm:text-sm font-bold text-[#2d1819] leading-snug mt-0.5 line-clamp-2">
                        {relCleanName}
                      </h3>
                    </div>
                  </div>
                  <div className="px-3.5 pb-3.5 pt-1 tabular-nums">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#781115]">
                      AL MAYOR
                    </p>
                    <p className="text-base sm:text-lg font-bold text-[#781115] leading-tight">
                      {formatUSD(rel.wholesalePrice)}
                    </p>
                    <p className="text-[11px] text-[#6b4849] mt-0.5">
                      Detal {formatUSD(rel.retailPrice)}
                    </p>
                    <p className="text-[11px] text-[#6b4849]">
                      Gran mayor {formatUSD(relMeta.granMayor)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};

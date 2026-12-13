import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  advisors,
  deliveryOptions,
  getCleanProductName,
  paymentOptions,
  products,
} from '../data/catalog';
import { ButterflyEmblem } from './BrandMark';

export interface CartItem {
  id: number;
  qty: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  clientName: string;
  deliveryMethod: string;
  paymentMethod: string;
  selectedAdvisor: string;
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onClientNameChange: (val: string) => void;
  onDeliveryChange: (val: string) => void;
  onPaymentChange: (val: string) => void;
  onAdvisorChange: (phone: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cart,
  clientName,
  deliveryMethod,
  paymentMethod,
  selectedAdvisor,
  onClose,
  onUpdateQty,
  onClientNameChange,
  onDeliveryChange,
  onPaymentChange,
  onAdvisorChange,
}) => {
  const [copied, setCopied] = useState(false);

  let grandTotal = 0;
  let totalSavings = 0;

  const lineItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      const isWholesale = item.qty >= 3;
      const unitPrice = isWholesale
        ? product.wholesalePrice
        : product.retailPrice;
      const subtotal = unitPrice * item.qty;
      grandTotal += subtotal;
      if (isWholesale) {
        totalSavings += (product.retailPrice - product.wholesalePrice) * item.qty;
      }
      return { item, product, isWholesale, unitPrice, subtotal };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const buildOrderMessage = () => {
    const safeName = clientName.trim() || 'Cliente';
    const lines = lineItems.map(
      ({ item, product, isWholesale, unitPrice, subtotal }) =>
        `• ${item.qty}x ${getCleanProductName(product.name)} ($${unitPrice.toFixed(2)} c/u ${
          isWholesale ? '⭐ MAYOR' : 'Detal'
        }) = *$${subtotal.toFixed(2)}*`
    );

    return (
      `🦋 *NUEVO PEDIDO - AREL BEAUTY* 🦋\n\n` +
      `👤 *Cliente:* ${safeName}\n` +
      `🚚 *Entrega:* ${deliveryMethod}\n` +
      `💳 *Pago:* ${paymentMethod}\n\n` +
      `🛍️ *Detalle del pedido:*\n${lines.join('\n')}\n\n` +
      `💰 *TOTAL ESTIMADO: $${grandTotal.toFixed(2)}*\n\n` +
      `¡Hola! Quisiera confirmar disponibilidad de estos productos ✨`
    );
  };

  const orderMessage = buildOrderMessage();
  const waHref = `https://wa.me/${selectedAdvisor}?text=${encodeURIComponent(
    orderMessage
  )}`;

  const handleCopy = () => {
    if (lineItems.length === 0) return;
    const cleanText = orderMessage.replace(/\*/g, '');
    navigator.clipboard?.writeText(cleanText).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-[#2d1819]/45 backdrop-blur-[2px] z-50"
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Tu Pedido Arel Beauty"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#fffafa] z-50 shadow-2xl border-l border-[#bfa048]/30 transform transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-5 py-4 bg-[#781115] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <ButterflyEmblem className="w-6 h-6 text-[#bfa048] shrink-0" />
            <div className="min-w-0">
              <h2 className="text-xl font-bold leading-none text-white truncate">
                Tu Pedido Arel Beauty
              </h2>
              <p className="text-xs text-[#e7d9ad] mt-1">
                3+ unidades iguales = Precio al Mayor automático
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors shrink-0"
            aria-label="Cerrar carrito"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {lineItems.length === 0 ? (
            <div className="text-center py-14 px-4 text-[#6b4849]">
              <p className="font-serif-brand text-2xl font-bold text-[#781115]">
                Tu carrito está vacío
              </p>
              <p className="text-xs mt-1.5 leading-relaxed">
                Agrega productos del catálogo para armar tu pedido al detal o al
                mayor.
              </p>
            </div>
          ) : (
            lineItems.map(({ item, product, isWholesale, unitPrice, subtotal }) => (
              <div
                key={product.id}
                className="bg-white p-3.5 rounded-2xl border border-[#bfa048]/30 tabular-nums"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-[#2d1819] leading-snug">
                    {getCleanProductName(product.name)}
                  </h4>
                  <span className="text-xs sm:text-sm font-bold text-[#2d1819] shrink-0">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-xs font-semibold text-[#781115]">
                    ${unitPrice.toFixed(2)} c/u
                  </span>
                  {isWholesale ? (
                    <span className="text-[11px] font-bold text-emerald-700">
                      · Precio Mayor aplicado
                    </span>
                  ) : (
                    <span className="text-[11px] text-[#6b4849]">
                      (Faltan {3 - item.qty} para mayor)
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between mt-2.5">
                  <div className="inline-flex items-center gap-2 bg-[#f9eaea] rounded-lg p-0.5 border border-[#bfa048]/30">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      aria-label={`Restar ${getCleanProductName(product.name)}`}
                      className="w-7 h-7 rounded-md bg-white text-xs font-bold text-[#781115] hover:bg-[#781115] hover:text-white transition-colors"
                    >
                      −
                    </button>
                    <span className="text-xs font-bold px-1">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      aria-label={`Sumar ${getCleanProductName(product.name)}`}
                      className="w-7 h-7 rounded-md bg-[#781115] text-xs font-bold text-white hover:bg-[#580b0e] transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {lineItems.length > 0 && (
          <div className="p-5 bg-[#f9eaea] border-t border-[#bfa048]/40 space-y-3 shrink-0">
            {totalSavings > 0 && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs px-3 py-2 rounded-xl font-medium text-center tabular-nums">
                Estás ahorrando{' '}
                <strong className="font-bold">${totalSavings.toFixed(2)}</strong>{' '}
                con precios al mayor
              </div>
            )}

            {grandTotal >= 300 && (
              <div className="bg-[#781115]/10 border border-[#781115]/25 text-[#781115] text-xs px-3 py-2 rounded-xl font-medium text-center">
                Tu pedido supera $300: consulta condiciones especiales de Gran
                Mayor al enviar.
              </div>
            )}

            <div className="flex items-center justify-between text-base font-bold text-[#781115]">
              <span>Total estimado:</span>
              <span className="text-2xl tabular-nums">
                ${grandTotal.toFixed(2)}
              </span>
            </div>

            <div className="space-y-2.5">
              <input
                type="text"
                value={clientName}
                onChange={(e) => onClientNameChange(e.target.value)}
                placeholder="Tu nombre y apellido"
                aria-label="Tu nombre y apellido"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#bfa048]/50 text-xs text-[#2d1819] placeholder-[#8c6b6c] focus:outline-none focus:border-[#781115]"
              />

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={deliveryMethod}
                  onChange={(e) => onDeliveryChange(e.target.value)}
                  aria-label="Método de entrega"
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#bfa048]/50 text-xs text-[#2d1819] focus:outline-none focus:border-[#781115]"
                >
                  {deliveryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>

                <select
                  value={paymentMethod}
                  onChange={(e) => onPaymentChange(e.target.value)}
                  aria-label="Método de pago"
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#bfa048]/50 text-xs text-[#2d1819] focus:outline-none focus:border-[#781115]"
                >
                  {paymentOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-[11px] font-semibold text-[#781115] mb-1.5">
                  Elige tu Asesor de Ventas:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {advisors.map((adv) => {
                    const checked = selectedAdvisor === adv.whatsappPhone;
                    return (
                      <label key={adv.id} className="cursor-pointer">
                        <input
                          type="radio"
                          name="advisor"
                          value={adv.whatsappPhone}
                          checked={checked}
                          onChange={() => onAdvisorChange(adv.whatsappPhone)}
                          className="sr-only"
                        />
                        <div
                          className={`p-2.5 rounded-xl border text-center text-xs transition-colors ${
                            checked
                              ? 'bg-[#781115] text-white border-[#781115]'
                              : 'bg-white text-[#2d1819] border-[#bfa048]/50 hover:border-[#781115]/50'
                          }`}
                        >
                          <p className="font-bold">{adv.label}</p>
                          <p className="text-[11px] opacity-85 tabular-nums">
                            {adv.displayPhone}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 min-h-[44px] rounded-full bg-[#1f8f4c] hover:bg-[#19783f] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Enviar por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="px-4 py-3 min-h-[44px] rounded-full bg-white border border-[#bfa048]/60 text-[#781115] hover:bg-[#781115] hover:text-white text-xs font-semibold transition-colors shrink-0"
              >
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

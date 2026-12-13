import React, { useState } from 'react';
import { faqs } from '../data/catalog';

export const InfoAndFaqSections: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      <section
        id="como-comprar"
        className="mt-14 pt-10 border-t border-[#bfa048]/30"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-[#781115] mb-6">
          Así compras, <span className="italic font-normal">en 3 pasos</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#fffafa] border border-[#bfa048]/30 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#781115] text-[#e7d9ad] font-serif-brand font-bold text-lg flex items-center justify-center shrink-0 tabular-nums">
              1
            </div>
            <div>
              <h3 className="font-sans text-sm font-bold text-[#2d1819]">
                Arma tu carrito
              </h3>
              <p className="text-xs text-[#6b4849] mt-0.5 leading-relaxed">
                Mira lo que hay disponible, con tus precios al detal y al mayor
                a la vista.
              </p>
            </div>
          </div>

          <div className="bg-[#fffafa] border border-[#bfa048]/30 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#781115] text-[#e7d9ad] font-serif-brand font-bold text-lg flex items-center justify-center shrink-0 tabular-nums">
              2
            </div>
            <div>
              <h3 className="font-sans text-sm font-bold text-[#2d1819]">
                Envíalo por WhatsApp
              </h3>
              <p className="text-xs text-[#6b4849] mt-0.5 leading-relaxed">
                Tu pedido llega armado con los precios calculados directo a tu
                asesor de Arel Beauty.
              </p>
            </div>
          </div>

          <div className="bg-[#fffafa] border border-[#bfa048]/30 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#781115] text-[#e7d9ad] font-serif-brand font-bold text-lg flex items-center justify-center shrink-0 tabular-nums">
              3
            </div>
            <div>
              <h3 className="font-sans text-sm font-bold text-[#2d1819]">
                Coordinamos pago y entrega
              </h3>
              <p className="text-xs text-[#6b4849] mt-0.5 leading-relaxed">
                Te confirmamos disponibilidad, tonos, método de pago y cómo lo
                recibes.
              </p>
            </div>
          </div>
        </div>

        <div
          id="precios-mayor"
          className="mt-6 bg-[#781115] text-[#f9eaea] rounded-3xl p-6 sm:p-8 shadow-md border border-[#bfa048]/40"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Mientras más llevas, menos pagas
          </h2>
          <p className="text-xs sm:text-sm text-[#f9eaea]/90 mt-1.5 max-w-2xl leading-relaxed">
            Los productos tienen precios pensados tanto para tu uso personal
            como para emprendedoras. Al elegir tus cantidades verás tu beneficio
            al mayor aplicado automáticamente.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-6">
            <div className="bg-white/10 border border-[#bfa048]/35 rounded-2xl p-4">
              <h3 className="font-serif-brand text-xl font-bold text-[#e7d9ad]">
                Detal
              </h3>
              <p className="text-xs text-[#f9eaea]/90 mt-1">
                El precio normal, desde una unidad.
              </p>
            </div>
            <div className="bg-white/10 border border-[#bfa048]/35 rounded-2xl p-4">
              <h3 className="font-serif-brand text-xl font-bold text-[#e7d9ad]">
                Al mayor
              </h3>
              <p className="text-xs text-[#f9eaea]/90 mt-1">
                A partir de 3 unidades del mismo producto.
              </p>
            </div>
            <div className="bg-white/10 border border-[#bfa048]/35 rounded-2xl p-4">
              <h3 className="font-serif-brand text-xl font-bold text-[#e7d9ad]">
                Gran mayor
              </h3>
              <p className="text-xs text-[#f9eaea]/90 mt-1">
                A partir de un gasto mínimo de $300 con condiciones especiales
                por WhatsApp.
              </p>
            </div>
          </div>

          <p className="text-xs text-[#e7d9ad] mt-4">
            ¿Revendes? Consulta con nuestros asesores por WhatsApp los precios
            sugeridos de referencia y combos para revendedoras de Arel Beauty.
          </p>
        </div>
      </section>

      <section id="faq" className="mt-14 pt-10 border-t border-[#bfa048]/30">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#781115] mb-6">
          Preguntas frecuentes
        </h2>
        <div className="bg-[#fffafa] rounded-3xl border border-[#bfa048]/30 divide-y divide-[#bfa048]/20 px-5 sm:px-7">
          {faqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-sans text-sm sm:text-base font-bold text-[#2d1819]">
                    {item.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full font-bold text-sm flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-45 bg-[#781115] text-white'
                        : 'bg-[#f9eaea] text-[#781115]'
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-2.5 pr-6 text-xs sm:text-sm text-[#5a3b3c] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

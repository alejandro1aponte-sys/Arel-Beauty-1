import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="nosotros"
      className="mt-14 pt-10 border-t border-[#bfa048]/30 scroll-mt-24"
    >
      <div className="bg-[#fffafa] border border-[#bfa048]/30 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-9 lg:gap-12 items-center">
          <div className="md:col-span-5">
            <div className="aspect-[4/5] w-full max-w-sm mx-auto rounded-2xl border-2 border-dashed border-[#bfa048]/60 bg-[#f7ecec] p-2 overflow-hidden">
              <img
                src="/assets/aistudio/image_0974790d.png"
                alt="Los fundadores de Arel Beauty"
                className="w-full h-full object-cover object-center rounded-xl"
                loading="lazy"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#bfa048]">
              NUESTRA HISTORIA ✨
            </span>

            <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold text-[#781115] mt-2 leading-tight">
              Dos corazones, un sueño y mucha pasión por el maquillaje
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#5a3b3c] leading-relaxed">
              <p>
                Arel Beauty nació del deseo de una pareja joven por construir
                algo propio, impulsados por las ganas de salir adelante y el
                amor por el mundo de la belleza. Lo que comenzó como una idea
                llena de ilusión hoy es una tienda hecha con dedicación, donde
                cada producto —desde el skincare hasta ese gloss que te hace
                sentir imparable— se elige pensando en ti.
              </p>
              <p>
                Creemos que arreglarte es un momento de amor propio, y por eso
                trabajamos juntos cada día para ofrecerte calidad, precios
                accesibles tanto al detal como al mayor, y una atención cercana
                de tú a tú. Gracias por formar parte de este sueño que seguimos
                construyendo con el corazón.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#bfa048]/25">
              <p className="font-serif-brand italic text-lg sm:text-xl font-semibold text-[#781115]">
                Con cariño,{' '}
                <span className="text-[#9e7d24]">
                  los fundadores de Arel Beauty 🦋
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

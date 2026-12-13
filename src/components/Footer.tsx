import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#781115] text-[#f9eaea] mt-14 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#f9eaea] flex items-center justify-center shrink-0 overflow-hidden p-1.5">
            <img
              src="/assets/aistudio/Screenshot_2026-12-06_7.20.59_PM_1a9b9959.png"
              alt="Arel Beauty"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h3 className="font-serif-brand text-xl font-bold tracking-widest text-[#e7d9ad]">
              AREL BEAUTY
            </h3>
            <p className="text-xs text-[#f9eaea]/85">
              Ventas al detal y al mayor · Envíos y entregas personalizadas
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#e7d9ad]">
          <a
            href="https://instagram.com/arell_beauty"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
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
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            TikTok: @arel_beauty
          </a>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import heroTexture from '../assets/hero.png';

const Hero = () => {
  const { t } = useTranslation();

  const scrollToForm = () => {
    const formElement = document.getElementById('participation-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-black text-zinc-100 min-h-screen flex items-center pt-20 pb-24 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 blur-3xl scale-110 pointer-events-none select-none bg-center bg-cover"
        style={{
          backgroundImage: `url(${heroTexture})`,
          filter: 'grayscale(100%) contrast(110%)',
        }}
      />
      <div className="absolute inset-0 bg-zinc-950/85 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.08),_transparent_55%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.14),_transparent_55%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col justify-end gap-10">
          <div className="inline-block border-l border-zinc-700 pl-4 py-1 animate-in fade-in slide-in-from-left-4 duration-1000">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
              {t('hero.badge')}
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight leading-[0.95] uppercase animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            {t('hero.title_start')}
            <br />
            <span className="text-zinc-300">{t('hero.title_highlight')}</span>
          </h1>

          <div className="flex flex-col gap-10 md:grid md:grid-cols-2 md:items-end md:gap-12 pt-2 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            <p className="text-base sm:text-lg md:text-xl text-zinc-300/90 font-light leading-relaxed max-w-md">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-8">
              <button
                onClick={scrollToForm}
                className="min-h-11 bg-white text-black px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-[0.2em] hover:bg-zinc-200 transition-all active:scale-[0.98]"
              >
                {t('hero.cta_main')}
              </button>

              <a
                href="#prizes"
                className="group min-h-11 inline-flex items-center justify-center gap-3 text-zinc-300 hover:text-zinc-100 transition-colors text-xs font-bold uppercase tracking-[0.2em]"
              >
                {t('hero.cta_sub')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-6 md:right-12 h-24 w-[1px] bg-zinc-800">
        <div className="h-1/2 w-full bg-zinc-100 animate-pulse" />
      </div>
    </section>
  );
};


export default Hero;

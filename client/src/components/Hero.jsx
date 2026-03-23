import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import heroTexture from '../assets/hero.png';
import { motion } from 'framer-motion';

const Hero = () => {
  const { t } = useTranslation();
  const MotionDiv = motion.div;
  const MotionH1 = motion.h1;

  const scrollToForm = () => {
    const formElement = document.getElementById('participation-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-24 overflow-hidden bg-[#070A1A] text-zinc-100">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(168,85,247,0.22),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.18),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(251,146,60,0.16),_transparent_55%)]" />

      <div
        className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-70"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(251,146,60,0.35), rgba(236,72,153,0.18), transparent 60%)',
        }}
      />
      <div
        className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-60"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(59,130,246,0.30), rgba(168,85,247,0.18), transparent 60%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-25 blur-3xl scale-110 pointer-events-none select-none bg-center bg-cover mix-blend-overlay"
        style={{
          backgroundImage: `url(${heroTexture})`,
          filter: 'grayscale(60%) contrast(115%)',
        }}
      />
      <div className="absolute inset-0 bg-[#070A1A]/70 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col justify-end gap-10">
          <MotionDiv
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-4 py-2"
          >
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-orange-400 to-pink-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-200/80">
              {t('hero.badge')}
            </span>
          </MotionDiv>

          <MotionH1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05 }}
            className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight leading-[0.95]"
          >
            <span className="bg-gradient-to-r from-orange-200 via-pink-200 to-violet-200 bg-clip-text text-transparent">
              {t('hero.title_start')}
            </span>
            <br />
            <span className="text-zinc-100">{t('hero.title_highlight')}</span>
          </MotionH1>

          <MotionDiv
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="flex flex-col gap-10 md:grid md:grid-cols-2 md:items-end md:gap-12 pt-2"
          >
            <p className="text-base sm:text-lg md:text-xl text-zinc-200/80 font-light leading-relaxed max-w-md">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
              <button
                onClick={scrollToForm}
                className="min-h-11 rounded-2xl px-7 py-4 font-bold text-xs uppercase tracking-[0.2em] text-white bg-gradient-to-r from-orange-500 via-pink-500 to-violet-500 shadow-lg shadow-pink-500/20 hover:brightness-110 transition-all active:scale-[0.98]"
              >
                {t('hero.cta_main')}
              </button>

              <a
                href="#prizes"
                className="min-h-11 inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-zinc-100 hover:bg-white/10 transition-all"
              >
                {t('hero.cta_sub')}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
};


export default Hero;

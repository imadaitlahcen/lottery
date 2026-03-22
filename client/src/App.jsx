import React from 'react';
import { useTranslation } from 'react-i18next';
import Hero from './components/Hero';
import PrizeGrid from './components/PrizeGrid';
import ParticipationForm from './components/ParticipationForm';
import LanguageSwitcher from './components/LanguageSwitcher';
import { ShieldCheck } from 'lucide-react';

function App() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-black font-sans text-white selection:bg-white selection:text-black">
      {/* Minimalist Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-zinc-900">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-8 h-8 border border-white flex items-center justify-center transition-all group-hover:bg-white group-hover:text-black">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold tracking-[0.4em] uppercase">Concours<span className="text-zinc-500">Pro</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-6 lg:gap-12">
            <div className="hidden lg:flex items-center gap-12 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
              <a href="#" className="hover:text-white transition-colors">{t('nav.univers')}</a>
              <a href="#prizes" className="hover:text-white transition-colors">{t('nav.collection')}</a>
            </div>
            
            <LanguageSwitcher />

            <a href="#participation-form" className="min-h-11 inline-flex items-center border border-white text-white px-8 py-2.5 hover:bg-white hover:text-black transition-all font-bold text-[10px] uppercase tracking-[0.3em]">
              {t('nav.participate')}
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pb-24 md:pb-0">
        <Hero />
        <PrizeGrid />
        <ParticipationForm />
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 border-t border-zinc-900 md:hidden">
        <div className="grid grid-cols-3 gap-2 px-4 py-3">
          <a
            href="#prizes"
            className="min-h-11 inline-flex items-center justify-center border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-600 transition-colors text-[10px] font-bold uppercase tracking-[0.3em]"
          >
            {t('nav.collection')}
          </a>
          <a
            href="#participation-form"
            className="min-h-11 inline-flex items-center justify-center bg-white text-black hover:bg-zinc-200 transition-colors text-[10px] font-bold uppercase tracking-[0.3em]"
          >
            {t('nav.participate')}
          </a>
          <div className="flex items-stretch justify-end">
            <LanguageSwitcher placement="top" />
          </div>
        </div>
      </div>

      {/* Industrial Footer */}
      <footer className="bg-black text-zinc-600 py-32 border-t border-zinc-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-2 space-y-10">
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 border border-zinc-700"></div>
                <span className="text-lg font-bold tracking-[0.4em] text-white uppercase font-mono">ConcoursPro</span>
              </div>
              <p className="max-w-md leading-relaxed font-light text-zinc-500 text-sm">
                {t('footer.description', "Operational excellence at the service of your ambitions. We orchestrate Europe's most prestigious draws with absolute integrity.")}
              </p>
            </div>
            
            <div className="space-y-8">
              <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.4em] border-l border-zinc-800 pl-4">{t('footer.nav_title', 'Navigation')}</h4>
              <ul className="space-y-4 text-[10px] font-bold uppercase tracking-[0.2em]">
                <li><a href="#prizes" className="hover:text-white transition-colors">{t('nav.collection')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('footer.rules', 'Official Rules')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('footer.privacy', 'Ethics & Data')}</a></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.4em] border-l border-zinc-800 pl-4">{t('footer.contact_title', 'Concierge')}</h4>
              <ul className="space-y-4 text-[10px] font-bold uppercase tracking-[0.2em]">
                <li className="flex items-center gap-3 text-zinc-400 font-mono tracking-tighter lowercase underline underline-offset-4">contact@concourspro.fr</li>
                <li className="font-light normal-case text-zinc-600 tracking-normal leading-relaxed">
                  {t('footer.support_hours', 'Personalized assistance\nMonday — Friday, 09:00 - 18:00')}
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-800">
            <p>© {currentYear} ConcoursPro. {t('footer.tagline', 'Excellence & Integrity.')}</p>
            <div className="flex gap-12">
              <a href="#" className="hover:text-white transition-colors">{t('footer.legal', 'Legal Mentions')}</a>
              <a href="#" className="hover:text-white transition-colors">{t('footer.privacy_short', 'Privacy')}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

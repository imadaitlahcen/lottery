import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown } from 'lucide-react';

const languages = [
  { code: 'fr', name: 'FR', flag: '🇫🇷' },
  { code: 'en', name: 'EN', flag: '🇬🇧' },
  { code: 'es', name: 'ES', flag: '🇪🇸' },
  { code: 'de', name: 'DE', flag: '🇩🇪' }
];

const LanguageSwitcher = ({ placement = 'bottom' }) => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="min-h-11 flex items-center gap-2 bg-zinc-950 border border-zinc-800 px-3 py-3 rounded-sm text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
      >
        <Globe className="w-3 h-3 text-zinc-500" />
        <span>{currentLanguage.name}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 w-32 bg-black border border-zinc-800 rounded-sm overflow-hidden z-[100] animate-in fade-in zoom-in-95 duration-200 ${
            placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
        >
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`w-full min-h-11 flex items-center gap-3 px-4 py-3 text-left text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
                  i18n.language === lang.code 
                    ? 'bg-white text-black' 
                    : 'text-zinc-400 hover:bg-zinc-950 hover:text-white'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[90]" 
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default LanguageSwitcher;

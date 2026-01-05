
import React from 'react';
import { Language, translations } from '../translations';

interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  count: number;
  isFailureMode: boolean;
  setIsFailureMode: (val: boolean) => void;
  lang: Language;
  setLang: (val: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ searchTerm, setSearchTerm, count, isFailureMode, setIsFailureMode, lang, setLang }) => {
  const t = translations[lang];

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b py-4 sm:py-6 transition-colors duration-700 ${
      isFailureMode ? 'bg-red-950/20 border-red-500/20' : 'bg-[#000a12]/80 border-blue-500/20'
    }`}>
      <div className="max-w-screen-lg mx-auto px-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Minimal NASA-style Vector Logo */}
            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-blue-700 rounded-full relative overflow-hidden border border-white/20">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(243,33,33,0.5),transparent)]"></div>
               <span className="text-white font-bold text-xs tracking-tighter">NASA</span>
            </div>
            
            <div className="flex flex-col">
              <h1 className={`mono text-lg font-bold tracking-tight transition-colors duration-700 ${
                isFailureMode ? 'text-red-400' : 'text-blue-100'
              }`}>{t.title}</h1>
              <span className={`text-[9px] uppercase tracking-[0.2em] font-medium ${
                isFailureMode ? 'text-red-900' : 'text-blue-400'
              }`}>{t.affiliation}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className={`mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 border transition-colors ${
                isFailureMode 
                  ? 'border-red-900/50 text-red-300 hover:bg-red-900/40' 
                  : 'border-blue-900/50 text-blue-300 hover:bg-blue-900/40'
              }`}
            >
              {lang === 'en' ? 'LOC:AR' : 'LOC:EN'}
            </button>
            
            <div className={`flex items-center p-0.5 border transition-colors ${
              isFailureMode ? 'border-red-900/30 bg-red-950/20' : 'border-blue-900/30 bg-blue-950/20'
            }`}>
              <button 
                onClick={() => setIsFailureMode(false)}
                className={`px-4 py-1.5 mono text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  !isFailureMode 
                    ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                    : 'text-blue-400/50 hover:text-blue-300'
                }`}
              >
                {t.pantheon}
              </button>
              <button 
                onClick={() => setIsFailureMode(true)}
                className={`px-4 py-1.5 mono text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  isFailureMode 
                    ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]' 
                    : 'text-red-400 hover:text-red-200'
                }`}
              >
                {t.shadows}
              </button>
            </div>
          </div>
        </div>

        <div className="relative w-full">
          <input 
            type="text" 
            placeholder={isFailureMode ? t.searchShadows : t.searchPantheon}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full mono border-0 border-b px-4 py-3 rounded-none focus:outline-none transition-all text-sm font-light placeholder:opacity-30 ${
              isFailureMode 
                ? 'bg-red-950/10 border-red-900/50 text-red-100 focus:border-red-400 focus:bg-red-950/30 placeholder:text-red-400' 
                : 'bg-blue-950/10 border-blue-900/50 text-blue-100 focus:border-blue-400 focus:bg-blue-950/30 placeholder:text-blue-400'
            }`}
          />
          <div className={`absolute ${lang === 'ar' ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 mono text-[10px] font-bold pointer-events-none uppercase tracking-widest transition-colors ${
            isFailureMode ? 'text-red-500/30' : 'text-blue-500/30'
          }`}>
            {count} {t.entries}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

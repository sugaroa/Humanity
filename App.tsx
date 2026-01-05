
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import FigureCard from './components/FigureCard';
import MusicPlayer from './components/MusicPlayer';
import { FIGURES } from './constants';
import { FAILURES } from './failures';
import { WikiData } from './types';
import { Language, translations } from './translations';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFailureMode, setIsFailureMode] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<WikiData | null>(null);
  const [lang, setLang] = useState<Language>('en');

  const t = translations[lang];
  const activeList = isFailureMode ? FAILURES : FIGURES;

  const filteredFigures = useMemo(() => {
    if (!searchTerm.trim()) return activeList;
    return activeList.filter(f => {
      const name = lang === 'ar' && f.nameAr ? f.nameAr : f.name;
      return name.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [searchTerm, activeList, lang]);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const isAhmedSelected = selectedPerson?.title === "Great Ahmed" || selectedPerson?.title === "أحمد العظيم";

  return (
    <div className={`min-h-screen transition-colors duration-700 pb-32 ${
      isFailureMode 
        ? 'bg-[#0a0505] selection:bg-red-900 selection:text-red-100' 
        : 'bg-[#00050a] selection:bg-blue-900 selection:text-white'
    } ${lang === 'ar' ? 'arabic-font' : ''}`}>
      <Header 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        count={filteredFigures.length}
        isFailureMode={isFailureMode}
        setIsFailureMode={setIsFailureMode}
        lang={lang}
        setLang={setLang}
      />

      <main className="max-w-screen-lg mx-auto px-6 mt-12 sm:mt-20">
        <div className="mb-20 space-y-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${isFailureMode ? 'bg-red-500' : 'bg-blue-500'}`}></div>
            <p className={`mono uppercase tracking-[0.3em] text-[10px] font-bold transition-colors duration-700 ${
              isFailureMode ? 'text-red-500/60' : 'text-blue-500/60'
            }`}>
              {isFailureMode ? t.hallOfFailures : t.curatedArchive}
            </p>
          </div>
          <h2 className={`mono text-3xl sm:text-5xl max-w-2xl leading-tight transition-colors duration-700 uppercase font-light ${
            isFailureMode ? 'text-red-100/90' : 'text-blue-100/90'
          }`}>
            {isFailureMode ? t.shadowsSubtitle : t.pantheonSubtitle}
          </h2>
        </div>

        <div className="flex flex-col relative">
           {/* Terminal background effect */}
           <div className={`absolute inset-0 opacity-[0.03] pointer-events-none pointer-events-none grid grid-cols-[repeat(auto-fill,minmax(20px,1fr))] grid-rows-[repeat(auto-fill,minmax(20px,1fr))] ${
             isFailureMode ? 'text-red-500' : 'text-blue-500'
           }`}>
             {Array.from({length: 400}).map((_, i) => <div key={i} className="border-[0.5px] border-current"></div>)}
           </div>

          {filteredFigures.length > 0 ? (
            filteredFigures.map((figure, idx) => (
              <FigureCard 
                key={`${isFailureMode ? 's' : 'p'}-${figure.id}-${figure.wikipediaTitle}-${lang}`} 
                figure={figure} 
                index={idx}
                onSelect={(data) => setSelectedPerson(data)}
                lang={lang}
              />
            ))
          ) : (
            <div className="py-20 text-center">
              <p className={`mono text-xl italic ${isFailureMode ? 'text-red-900/40' : 'text-blue-900/40'}`}>
                {t.noEntries}
              </p>
            </div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {selectedPerson && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#00050a]/95 backdrop-blur-md"
            onClick={() => setSelectedPerson(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`border-t-4 max-w-2xl w-full rounded-none overflow-hidden shadow-2xl flex flex-col max-h-[90vh] ${
                isFailureMode ? 'bg-[#1a0505] border-red-600' : 'bg-[#000a1a] border-blue-600'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-64 sm:h-80 bg-zinc-900 relative flex-shrink-0">
                <img 
                  src={selectedPerson.originalimage?.source || selectedPerson.thumbnail?.source} 
                  className={`w-full h-full object-cover grayscale brightness-50 ${isFailureMode ? 'sepia-[0.5]' : ''}`}
                  alt={selectedPerson.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>
                <div className={`absolute bottom-0 left-0 p-8 w-full ${lang === 'ar' ? 'text-right' : ''}`}>
                   <div className="flex items-center gap-3 mb-2">
                     <span className={`mono text-[10px] px-2 py-0.5 border ${isFailureMode ? 'border-red-500 text-red-500' : 'border-blue-500 text-blue-500'}`}>SEC_LEVEL: TOP</span>
                   </div>
                  <h2 className={`mono text-3xl font-bold uppercase tracking-widest ${
                    isFailureMode ? 'text-red-100' : 'text-blue-100'
                  }`}>
                    {selectedPerson.title}
                  </h2>
                </div>
              </div>

              <div className="p-8 overflow-y-auto flex-1">
                <p className={`mono text-sm leading-relaxed whitespace-pre-wrap ${
                  isFailureMode ? 'text-red-100/70' : 'text-blue-100/70'
                } ${lang === 'ar' ? 'text-right' : ''}`}>
                  {selectedPerson.extract}
                </p>
                
                <div className={`flex gap-4 mt-8 sticky bottom-0 pt-4 ${
                  isFailureMode ? 'bg-[#1a0505]' : 'bg-[#000a1a]'
                } ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <button 
                    className={`px-8 py-3 mono font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 border ${
                      isFailureMode 
                        ? 'bg-red-600 border-red-500 text-white hover:bg-red-700' 
                        : 'bg-blue-600 border-blue-500 text-white hover:bg-blue-700'
                    }`}
                    onClick={() => setSelectedPerson(null)}
                  >
                    {isAhmedSelected ? t.acknowledgeLegend : t.closeRecord}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <MusicPlayer />

      <footer className={`mt-40 border-t py-12 px-6 ${isFailureMode ? 'border-red-900/10' : 'border-blue-900/10'}`}>
        <div className={`max-w-screen-lg mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 mono text-[10px] font-bold uppercase tracking-widest ${
          isFailureMode ? 'text-red-900/60' : 'text-blue-900/60'
        } ${lang === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
          <div className="flex items-center gap-4">
             <div className={`w-8 h-8 flex items-center justify-center border ${isFailureMode ? 'border-red-900/40' : 'border-blue-900/40'}`}>
                <span className="text-[8px]">FBA</span>
             </div>
             <span>&copy; {new Date().getFullYear()} {t.footerText}</span>
          </div>
          <div className={`flex gap-6 ${lang === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
            <button onClick={() => setIsFailureMode(false)} className={`transition-colors uppercase border-b border-transparent ${isFailureMode ? 'hover:text-red-200' : 'hover:text-blue-400 hover:border-blue-400'}`}>{t.pantheon}</button>
            <button onClick={() => setIsFailureMode(true)} className={`transition-colors uppercase border-b border-transparent ${isFailureMode ? 'hover:text-red-200' : 'hover:text-blue-400 hover:border-blue-400'}`}>{t.shadows}</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

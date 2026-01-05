
import React, { useState, useEffect, useRef } from 'react';
import { Figure, WikiData } from '../types';
import { fetchWikiSummary } from '../services/wikipedia';
import { Language, translations } from '../translations';

interface FigureCardProps {
  figure: Figure;
  index: number;
  onSelect: (data: WikiData) => void;
  lang: Language;
}

const FigureCard: React.FC<FigureCardProps> = ({ figure, index, onSelect, lang }) => {
  const [data, setData] = useState<WikiData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [hasEnteredViewport, setHasEnteredViewport] = useState<boolean>(false);
  
  const cardRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setHasEnteredViewport(true);
        } else {
          setIsVisible(false);
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '100px' 
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (figure.isCustom) {
      setData({
        title: lang === 'ar' ? (figure.nameAr || figure.name) : figure.name,
        extract: lang === 'ar' ? figure.manualExtractAr : figure.manualExtract,
        thumbnail: { source: figure.manualImage || '', width: 400, height: 600 },
        originalimage: { source: figure.manualImage || '', width: 400, height: 600 }
      });
      setLoading(false);
    } else if (hasEnteredViewport) {
      setLoading(true);
      const loadData = async () => {
        const wikiData = await fetchWikiSummary(figure.wikipediaTitle, lang);
        setData(wikiData);
        setLoading(false);
      };
      loadData();
    }
  }, [hasEnteredViewport, figure.wikipediaTitle, figure.isCustom, figure.name, figure.nameAr, figure.manualExtract, figure.manualExtractAr, figure.manualImage, lang]);

  const firstSentence = data?.extract 
    ? data.extract.split('. ')[0] + '.' 
    : loading ? (lang === 'ar' ? '...جاري جلب السجلات' : 'SCANNING_DATABASE...') : (lang === 'ar' ? 'لا توجد بيانات وصفية.' : 'NO_METADATA_AVAILABLE.');

  const numberLabel = figure.isFailure ? `S${figure.id}` : `ID:${String(figure.id).padStart(4, '0')}`;

  const handleClick = () => {
    if (data) {
      onSelect(data);
    }
  };

  const displayName = figure.isCustom && lang === 'ar' ? (figure.nameAr || figure.name) : figure.name;

  return (
    <div 
      ref={cardRef}
      onClick={handleClick}
      className={`group flex items-start gap-8 py-10 border-b transition-all duration-700 ease-out transform cursor-pointer ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${
        figure.isFailure 
          ? 'border-red-900/10 hover:bg-red-500/[0.03]' 
          : 'border-blue-900/10 hover:bg-blue-500/[0.03]'
      } ${figure.isGlitchy ? 'border-red-500/20' : ''}`}
    >
      <div className={`w-20 flex-shrink-0 mono text-xs tracking-widest pt-1 flex flex-col items-start gap-1 ${
        figure.isFailure 
          ? (figure.isGlitchy ? 'text-red-500' : 'text-red-400/50') 
          : 'text-blue-400/50'
      }`}>
        <span>{numberLabel}</span>
        {figure.isCustom && !figure.isFailure && <span className="text-[10px] text-yellow-500/60">PRIME</span>}
        {figure.isGlitchy && <span className="text-[10px] animate-pulse">ERROR</span>}
      </div>
      
      <div className="flex-1 space-y-4">
        <div className="flex items-center gap-4">
          <h2 className={`mono text-2xl sm:text-3xl font-light tracking-[0.1em] leading-none transition-colors uppercase ${
            figure.isGlitchy ? 'text-red-500 animate-pulse' : 
            figure.isFailure ? 'text-red-100/60 group-hover:text-red-100' : 'text-blue-100/60 group-hover:text-blue-100'
          }`}>
            {displayName}
          </h2>
          {figure.isCustom && <div className="h-[1px] flex-1 bg-current opacity-10"></div>}
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <p className={`mono text-sm leading-relaxed max-w-2xl transition-all ${
              figure.isGlitchy ? 'text-red-400/60 italic' : 
              figure.isFailure ? 'text-red-100/30 group-hover:text-red-100/50' : 'text-blue-100/30 group-hover:text-blue-100/50'
            }`}>
              {firstSentence}
            </p>
            {(data?.extract) && (
              <span 
                className={`inline-block mt-4 mono text-[10px] font-bold uppercase tracking-[0.3em] transition-colors duration-200 border-b border-transparent hover:border-current ${
                   figure.isFailure ? 'text-red-500' : 'text-blue-500'
                }`}
              >
                {t.expandRecord}
              </span>
            )}
          </div>

          {(data?.thumbnail || figure.manualImage) && (
             <div className={`w-full md:w-32 h-32 flex-shrink-0 overflow-hidden transition-all duration-700 ease-in-out border p-1 ${
               figure.isGlitchy ? 'grayscale sepia opacity-40 contrast-150 border-red-500/30' :
               figure.isFailure ? 'grayscale brightness-50 border-red-900/20 group-hover:brightness-100 group-hover:grayscale-0' : 'grayscale brightness-50 border-blue-900/20 group-hover:brightness-100 group-hover:grayscale-0'
             }`}>
                <img 
                  src={data?.thumbnail?.source || figure.manualImage} 
                  alt={displayName} 
                  className="w-full h-full object-cover transition-transform duration-700"
                  loading="lazy"
                />
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(FigureCard);

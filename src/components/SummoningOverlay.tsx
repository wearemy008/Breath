import React, { useState, useEffect } from 'react';
import { Search, ArrowUp, Sparkles, X } from 'lucide-react';
import { useTranslation } from '../i18n';

export default function SummoningOverlay({ onClose }: { onClose: () => void }) {
  const [inputValue, setInputValue] = useState('');
  const [isResolving, setIsResolving] = useState(false);
  const { t } = useTranslation();

  const handleResolve = () => {
    if (!inputValue) return;
    setIsResolving(true);
    // Simulate AI gentle resolution
    setTimeout(() => {
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-surface-container-highest/60 backdrop-blur-md cursor-pointer animate-in fade-in duration-500" 
        onClick={onClose}
      />
      
      {/* Sheet Container */}
      <div className="relative w-full max-w-2xl bg-surface/90 backdrop-blur-2xl rounded-none md:mb-8 flex flex-col overflow-hidden shadow-[0_-20px_60px_rgba(0,0,0,0.5)] border-t border-outline-variant/15 md:border md:border-outline-variant/15 animate-in slide-in-from-bottom-8 duration-500 pb-safe">
        
        {/* Texture Overlay */}
        <div className="absolute inset-0 noise-overlay" />
        
        {/* Drag Handle (Mobile) */}
        <div className="w-full flex justify-center pt-4 pb-2 md:hidden">
          <div className="w-12 h-1 bg-outline-variant/30 rounded-full" />
        </div>
        
        <div className="px-8 pt-8 pb-12 flex flex-col items-center gap-10 relative z-10 w-full">
          {/* Sprout Sketch */}
          <div className="w-24 h-24 relative flex items-center justify-center mb-2">
            <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-xl animate-pulse" />
            <img 
              alt="Delicate plant sketch" 
              className="w-24 h-24 object-contain invert grayscale mix-blend-screen opacity-80 rounded-none border border-outline-variant p-1" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuATsNykAu50N74Hb2-PaBi02VDQKDADBjWHJUZrC93toNB5GKXxOpzboKeX682o5vw3E2w-mMCDl2o4yynY0YpyFEvt3N2LL-tZ8SgWHgQ4dw6Ng7G5d6DHtPLmaCgnHmATIaUYaEx3Xf9L1lWFEuCBw9HmeR9y3k10wkjoNzgWe0ScE6tOYLrgJARjRkeUuXS7KbQYLwNvt0c-fM9eaxX6WNgibr3LUW3VgixYtEw_q8Fw0T8AQdUGSEvvRZurCugyi5rI2q_iG9-3"
            />
          </div>
          
          <h2 className={`font-headline text-3xl md:text-4xl text-primary-dim font-light text-center tracking-wide leading-tight transition-opacity duration-500 ${isResolving ? 'opacity-0' : 'opacity-100'}`}>
            {t('summoning.title')}
          </h2>
          
          {isResolving ? (
             <div className="flex flex-col items-center gap-6 py-8 animate-in fade-in duration-700">
               <Sparkles className="w-8 h-8 text-primary animate-pulse" strokeWidth={1} />
               <p className="font-headline text-2xl text-on-surface tracking-wide italic">{t('summoning.resolving')}</p>
             </div>
          ) : (
            <>
              <div className="w-full max-w-md relative group">
                <div className="absolute inset-0 bg-surface-container-highest rounded-none blur-md opacity-50 group-focus-within:bg-primary-fixed group-focus-within:opacity-40 transition-all duration-500" />
                <div className="relative flex items-center bg-surface-container-highest rounded-none p-2 outline outline-1 outline-outline-variant/50 focus-within:outline-primary/40 focus-within:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-300">
                  <Search className="w-5 h-5 text-outline ml-4 font-light" strokeWidth={1.5} />
                  <input 
                    autoFocus 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline/70 font-body text-lg px-4 py-3 outline-none" 
                    placeholder={t('summoning.placeholder')}
                    type="text"
                    onKeyDown={(e) => e.key === 'Enter' && handleResolve()}
                  />
                  <button 
                    onClick={handleResolve}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      inputValue ? 'bg-gradient-to-br from-primary to-primary-container text-on-primary hover:opacity-90' : 'bg-surface-dim text-outline/50'
                    }`}
                  >
                    <ArrowUp className="w-5 h-5 font-light" strokeWidth={2} />
                  </button>
                </div>
              </div>
              
              <div className="flex flex-wrap justify-center gap-3 w-full max-w-xl mt-4">
                <button 
                  onClick={() => { setInputValue(t('summoning.suggest1')); }}
                  className="px-5 py-2.5 rounded-none bg-surface-container-low text-on-surface-variant font-label text-sm outline outline-1 outline-outline-variant/50 hover:bg-surface-container hover:text-tertiary transition-colors shadow-sm"
                >
                  {t('summoning.suggest1')}
                </button>
                <button 
                  onClick={() => { setInputValue(t('summoning.suggest2')); }}
                  className="px-5 py-2.5 rounded-none bg-surface-container-low text-on-surface-variant font-label text-sm outline outline-1 outline-outline-variant/50 hover:bg-surface-container hover:text-tertiary transition-colors shadow-sm"
                >
                  {t('summoning.suggest2')}
                </button>
                <button 
                  onClick={() => { setInputValue(t('summoning.suggest3')); }}
                  className="px-5 py-2.5 rounded-none bg-surface-container-low text-on-surface-variant font-label text-sm outline outline-1 outline-outline-variant/50 hover:bg-surface-container hover:text-tertiary transition-colors shadow-sm"
                >
                  {t('summoning.suggest3')}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

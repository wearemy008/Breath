import React, { useState, useEffect } from 'react';
import { Menu, Sprout } from 'lucide-react';
import { useTranslation } from '../i18n';

export default function TabGarden({ onBeginDisconnect }: { onBeginDisconnect: () => void }) {
  const { t } = useTranslation();
  const [isFocusing, setIsFocusing] = useState(false);
  const [focusSeconds, setFocusSeconds] = useState(0);

  useEffect(() => {
    let interval: number;
    if (isFocusing) {
      interval = window.setInterval(() => {
        setFocusSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => window.clearInterval(interval);
  }, [isFocusing]);

  const toggleFocus = () => {
    setIsFocusing(!isFocusing);
    if (!isFocusing) {
      setFocusSeconds(0);
    }
  };

  const formatMinutes = Math.floor(focusSeconds / 60);
  const formatSecs = focusSeconds % 60;

  return (
    <div className="w-full h-full overflow-y-auto pb-32">
      <header className="bg-surface/40 backdrop-blur-md sticky top-0 flex justify-between items-center px-6 py-4 w-full z-40 transition-colors">
        <div className="flex flex-1 items-center gap-4">
          <button className="text-outline hover:opacity-80 transition-opacity active:scale-95 duration-300">
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          </button>
          <h1 className="font-headline italic font-medium text-outline text-2xl tracking-wide">Observatory</h1>
        </div>
        <div>
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden ghost-border">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJgP_T8LRP6ZtN5npumtSpvOex_cD9imRRZQPw_-pjy5efscp9a0r-A4HW1BKf2nnG3pq-KYaFcrERIWW6lFGnAKOwiCyLWE21YVMCoa_1darM-bBG1m1v9uUbCavi9uwLIh5MYD9e1pIINGQLx-MykE5uh4ZcBxMbJ_LywMd-rBq1qKqX0nUAQDcAUW3-fxipIyfPzY_9-YaYs6SI1OcL__YEaxAZEKZ9574bKurVpna0av2ts7JJhG74MDuNkAiC-HYyLL9zKDgb" 
            />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-20 w-full">
        <section className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-headline text-5xl md:text-6xl font-light text-on-surface mb-4 tracking-[-0.02em]">{t('garden.title')}</h2>
            <p className="font-body text-on-surface-variant text-lg leading-relaxed max-w-lg">
              {t('garden.desc')}
            </p>
          </div>
          <div className="flex gap-8 items-center bg-surface-container-low px-8 py-6 rounded-none ghost-border transition-all duration-500">
            {isFocusing ? (
              <div className="flex flex-col text-primary animate-pulse">
                <span className="text-sm font-label tracking-wider uppercase mb-1">{t('garden.focus.active')}</span>
                <span className="font-headline text-3xl">
                  {String(formatMinutes).padStart(2, '0')}:{String(formatSecs).padStart(2, '0')}
                </span>
              </div>
            ) : (
              <>
                <div className="flex flex-col">
                  <span className="text-sm font-label text-on-surface-variant tracking-wider uppercase mb-1">{t('garden.stats.time')}</span>
                  <span className="font-headline text-3xl text-on-surface">14h</span>
                </div>
                <div className="w-px h-12 bg-surface-container-highest"></div>
                <div className="flex flex-col">
                  <span className="text-sm font-label text-on-surface-variant tracking-wider uppercase mb-1">{t('garden.stats.seeds')}</span>
                  <span className="font-headline text-3xl text-on-surface">3</span>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {/* Large Focus Flora */}
          <div className="md:col-span-2 bg-surface-container-low rounded-none p-8 md:p-12 min-h-[400px] flex flex-col justify-between ghost-border relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-fixed opacity-30 rounded-full blur-[80px]"></div>
            <div className="relative z-10">
              <h3 className="font-headline text-3xl text-on-surface mb-2">{t('garden.oak.title')}</h3>
              <p className="font-body text-on-surface-variant">{t('garden.oak.desc')}</p>
            </div>
            <div className="relative z-10 self-center md:self-end mt-12 md:mt-0 p-4">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtkETZdq1JNFJHteDG373oBQ6aLeTqw2oB_pvXfQ8F8nF2nQMIlAQZURoBCxSecJu-mkpA960yOCvK0Ks1pbVfrpznJwcYxTCAK-pBveXMRx2cbErvZocOtH585T_gxIYFl4NSbgzIzZwNuGqjYmF7ETiq80ZXNHXtgY0brpoclKmaKdE7Ez9Yj06KM-hsF89vbph5i-gDCh50JHcFxYk7hUoKafYUDPGLBpMUi53Y6wNNM3M0ClHaCa_YFqht39sTjswnyR9AeQVh" 
                alt="Oak" 
                className="w-48 h-64 object-cover invert grayscale mix-blend-screen opacity-80 rounded-none border border-outline-variant p-1"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 md:gap-8">
            <div className="bg-surface-container-lowest rounded-none p-8 flex-grow flex flex-col justify-between ambient-shadow">
              <div>
                <h4 className="font-headline text-2xl text-on-surface mb-1">{t('garden.fern.title')}</h4>
                <p className="font-body text-sm text-on-surface-variant">{t('garden.fern.desc')}</p>
              </div>
              <div className="self-end mt-8 p-2">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiKg6jX2FSAxQfyDmP079NsukD1ko3hMnM7tXDvKx60s44-QY_Ql0tedl_CFtRS9IrZd1r1SmPY8h2-76TqGeqwLTOqvrWqueAEShr1kvBGXC7Rity3DzrjBdQPBklTBt3QxcG0dkAaiRM6qAYiKcNWBTgPRXkdnEPwWLljRun5c46w-R11WG-FrsvTiOsyauHXtSmfUzxqzjjp274Mxnmv9ULwInm23s-dYOSxFbOnPXfAM9zMy5qqG8tnlSCZ71Sk-Ck1GHmR1wS" 
                  alt="Fern" 
                  className="w-24 h-24 object-cover invert grayscale mix-blend-screen opacity-80 rounded-none border border-outline-variant p-1"
                />
              </div>
            </div>

            <div className="bg-surface-container rounded-none p-8 flex-grow flex flex-col justify-between ghost-border">
              <div>
                <h4 className="font-headline text-2xl text-on-surface mb-1">{t('garden.moss.title')}</h4>
                <p className="font-body text-sm text-on-surface-variant">{t('garden.moss.desc')}</p>
              </div>
              <div className="self-end mt-8 p-2">
                <img 
                   src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPVoxnABwYZ4KaHw9S1Y6UYs2gqt-l4HJKUPVpJ8eJQmAUXnBaZrTPu7u2IUzgP33u_ad-stZ6MWC0p0DCPLzitXAFldhnENT5gWnQNPLU3g5_1yDKxkZvw5iYKCTnomZ0Hb0bMZrv-7XbVea-gXLsLnJRLTZ_6vxcuiJ9s_vbH8gdYI85GkAd6Ho6MSj4Wh5FrkvqDCr_or_1xPAFoJjRhzY6vIuE-49PGNsLJi7r4W8YJP2oAhxyAya-dJ1JVaVSj3ExTZ-l9G5x"
                   alt="Moss"
                   className="w-20 h-20 object-cover invert grayscale mix-blend-screen opacity-80 rounded-none border border-outline-variant p-1"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="flex justify-center mt-12 gap-4">
          <button 
            onClick={toggleFocus}
            className={`px-10 py-5 rounded-none font-label text-lg tracking-wide hover:opacity-90 flex items-center gap-3 transition-all duration-300 ${isFocusing ? 'bg-transparent border border-primary/40 text-primary' : 'btn-gradient text-on-primary'}`}
          >
            <Sprout strokeWidth={1.5} className={`w-6 h-6 ${isFocusing ? 'animate-bounce' : ''}`} />
            {isFocusing ? t('garden.focus.stop') : t('garden.btn')}
          </button>
        </section>
      </main>
    </div>
  );
}

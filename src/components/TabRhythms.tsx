import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu } from 'lucide-react';
import { useTranslation } from '../i18n';

export default function TabRhythms() {
  const { t } = useTranslation();
  const [morningLight, setMorningLight] = useState(35);
  const [eveningRest, setEveningRest] = useState(70);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    if (!isSyncing) return;
    
    // Simulate natural light curve based on time
    const interval = window.setInterval(() => {
      const hour = new Date().getHours() + new Date().getMinutes() / 60;
      let newMorning = 0;
      let newEvening = 0;
      
      if (hour >= 6 && hour <= 12) {
        newMorning = ((hour - 6) / 6) * 100;
        newEvening = 0;
      } else if (hour > 12 && hour < 18) {
        newMorning = 100;
        newEvening = ((hour - 12) / 6) * 30;
      } else {
        newMorning = 0;
        newEvening = 80;
      }
      
      setMorningLight(newMorning);
      setEveningRest(newEvening);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isSyncing]);

  return (
    <div className="w-full h-full overflow-y-auto pb-32">
      <header className="bg-surface/40 backdrop-blur-md sticky top-0 flex justify-between items-center px-6 py-4 w-full z-40 transition-colors">
        <div className="flex items-center gap-4">
          <button className="text-outline hover:opacity-80 transition-opacity active:scale-95 duration-300">
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          </button>
          <h1 className="font-headline italic font-medium text-outline text-2xl tracking-wide">{t('header.title')}</h1>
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

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-24">
        <div className="mb-12 md:mb-24 text-center max-w-2xl mx-auto">
          <h2 className="font-headline font-light text-5xl md:text-6xl text-on-surface mb-6 tracking-tight">{t('rhythms.title')}</h2>
          <p className="font-body text-on-surface-variant text-lg font-light leading-relaxed">
            {t('rhythms.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Morning Light */}
          <div className="md:col-span-6 space-y-12">
            <section className="bg-surface-container-low rounded-xl p-8 md:p-10 transition-colors duration-500 hover:bg-surface-container">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shadow-ambient">
                  <Sun className="w-5 h-5 text-tertiary" strokeWidth={1.5} />
                </div>
                <h3 className="font-headline text-2xl text-on-surface font-light">{t('rhythms.morning.title')}</h3>
              </div>

              <div className="space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm font-label text-on-surface-variant">
                    <span>{t('rhythms.morning.dawn')}</span>
                    <span>{t('rhythms.morning.noon')}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" max="100" 
                    value={morningLight}
                    onChange={(e) => setMorningLight(Number(e.target.value))}
                    className="rhythm-slider" 
                  />
                  <p className="text-xs text-outline font-label mt-2 text-center opacity-70">{t('rhythms.morning.intensity')}</p>
                </div>

                <div className="space-y-6 pt-4">
                  <div className="flex items-center justify-between group">
                    <div>
                      <h4 className="font-body font-medium text-on-surface text-base group-hover:text-primary transition-colors">{t('rhythms.morning.wake')}</h4>
                      <p className="font-body text-on-surface-variant text-sm mt-1">{t('rhythms.morning.wakeDesc')}</p>
                    </div>
                    <input type="checkbox" className="pebble-toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between group">
                    <div>
                      <h4 className="font-body font-medium text-on-surface text-base group-hover:text-primary transition-colors">{t('rhythms.morning.chimes')}</h4>
                      <p className="font-body text-on-surface-variant text-sm mt-1">{t('rhythms.morning.chimesDesc')}</p>
                    </div>
                    <input type="checkbox" className="pebble-toggle" />
                  </div>
                </div>
              </div>
            </section>

            <div className="bg-surface-container-lowest rounded-xl p-6 ring-1 ring-outline-variant/15 relative overflow-hidden ghost-border">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-tertiary-container/30 rounded-full blur-2xl"></div>
              <p className="font-headline italic text-on-surface-variant text-lg">{t('rhythms.quote')}</p>
            </div>
          </div>

          {/* Evening Rest */}
          <div className="md:col-span-6 space-y-12">
            <section className="bg-surface-container-low rounded-xl p-8 md:p-10 transition-colors duration-500 hover:bg-surface-container mt-0 md:mt-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shadow-ambient">
                  <Moon className="w-5 h-5 text-secondary" strokeWidth={1.5} />
                </div>
                <h3 className="font-headline text-2xl text-on-surface font-light">{t('rhythms.evening.title')}</h3>
              </div>

              <div className="space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm font-label text-on-surface-variant">
                    <span>{t('rhythms.evening.dusk')}</span>
                    <span>{t('rhythms.evening.midnight')}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" max="100" 
                    value={eveningRest}
                    onChange={(e) => setEveningRest(Number(e.target.value))}
                    className="rhythm-slider" 
                  />
                  <p className="text-xs text-outline font-label mt-2 text-center opacity-70">{t('rhythms.evening.pacing')}</p>
                </div>

                <div className="space-y-6 pt-4">
                  <div className="flex items-center justify-between group">
                    <div>
                      <h4 className="font-body font-medium text-on-surface text-base group-hover:text-primary transition-colors">{t('rhythms.evening.blue')}</h4>
                      <p className="font-body text-on-surface-variant text-sm mt-1">{t('rhythms.evening.blueDesc')}</p>
                    </div>
                    <input type="checkbox" className="pebble-toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between group">
                    <div>
                      <h4 className="font-body font-medium text-on-surface text-base group-hover:text-primary transition-colors">{t('rhythms.evening.silence')}</h4>
                      <p className="font-body text-on-surface-variant text-sm mt-1">{t('rhythms.evening.silenceDesc')}</p>
                    </div>
                    <input type="checkbox" className="pebble-toggle" defaultChecked />
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sync Section */}
          <div className="md:col-span-12 mt-8 md:mt-4">
            <div className="bg-surface-container-lowest rounded-xl p-8 ghost-border flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <h3 className="font-headline text-xl text-on-surface font-light mb-2">{t('rhythms.sync.title')}</h3>
                <p className="font-body text-on-surface-variant text-sm max-w-md">{t('rhythms.sync.desc')}</p>
              </div>
              <button 
                onClick={() => setIsSyncing(!isSyncing)}
                className={`px-8 py-3 rounded-none font-label text-sm transition-all duration-300 shadow-ambient whitespace-nowrap ghost-border ${isSyncing ? 'bg-primary border-primary text-on-primary' : 'bg-surface-container hover:bg-surface-container-high text-on-surface'}`}
              >
                {isSyncing ? t('rhythms.sync.active') : t('rhythms.sync.btn')}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

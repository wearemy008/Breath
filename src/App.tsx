/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import TabBreathe from './components/TabBreathe';
import TabRhythms from './components/TabRhythms';
import TabGarden from './components/TabGarden';
import SummoningOverlay from './components/SummoningOverlay';
import { SunDim, Leaf, Flower, Moon } from 'lucide-react';
import { useTranslation } from './i18n';

export default function App() {
  const [activeTab, setActiveTab] = useState<'breathe' | 'rhythms' | 'garden'>('breathe');
  const [isSummoning, setIsSummoning] = useState(false);
  const { lang, toggleLang, t } = useTranslation();

  return (
    <div className="w-full h-screen relative bg-background text-on-background font-body overflow-hidden">
      <button 
        onClick={toggleLang}
        className="fixed top-8 right-8 z-50 px-4 py-2 border border-outline-variant/30 bg-surface-container-highest/60 backdrop-blur-md font-headline text-sm tracking-widest uppercase transition-all hover:border-primary/50 group cursor-pointer flex items-center shadow-ambient hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
      >
        <span className={lang === 'en' ? 'text-primary' : 'text-outline hover:text-on-surface transition-colors'}>EN</span>
        <span className="text-outline/40 mx-2 font-light">/</span>
        <span className={lang === 'zh' ? 'text-primary font-bold' : 'text-outline hover:text-on-surface transition-colors'}>中文</span>
      </button>

      {/* Background for Breathe tab is special, otherwise standard grain overlay */}
      {activeTab === 'breathe' ? (
        <div className="absolute inset-0 z-0 bg-surface-container-high">
          <img 
            alt="Misty forest" 
            className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity grayscale" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQoR_7TLfWJKtE0BB0o6obyeIQOAs4ADiivSv9y_lEgjLXSjDZnLrg1_uEv-d4WQv-gHX1qCRuhhihD368WREQK0A17UyvTcEZzKznLkTMqVpfNkV1hZfHU81rrN5eIqPb9sCyDHYXJtkZn1aO91bgpyFNjuKnJ2klBYN2exp9lewRN4eyBtDMu1UcjWuA6Q3stWusau2zm7pdWlMczobHjk_76HbBJPBfyGOOb_9-UryXFtbeklfMLX7m7c2DQOYTPw2_dgHtzW8v"
          />
        </div>
      ) : null}
      
      <div className="absolute inset-0 z-10 noise-overlay" />

      <div className="relative z-20 w-full h-full">
        {activeTab === 'breathe' && <TabBreathe />}
        {activeTab === 'rhythms' && <TabRhythms />}
        {activeTab === 'garden' && <TabGarden onBeginDisconnect={() => setIsSummoning(true)} />}
      </div>

      {isSummoning && <SummoningOverlay onClose={() => setIsSummoning(false)} />}

      {/* Floating Navigation */}
      <nav className="bg-surface-container-highest/60 backdrop-blur-2xl rounded-none mb-6 w-[92%] max-w-lg border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] fixed bottom-0 left-1/2 -translate-x-1/2 z-40 flex justify-around items-center p-2 isolate">
        <button 
          onClick={() => setActiveTab('breathe')}
          className={`flex flex-col items-center justify-center px-5 py-2 transition-colors relative z-10 group ${activeTab === 'breathe' ? 'text-primary' : 'text-outline hover:text-on-surface'}`}
        >
          {activeTab === 'breathe' && <div className="absolute inset-0 bg-primary/10 rounded-none -z-10" />}
          <SunDim className={`mb-1 w-6 h-6 duration-300 group-active:scale-95 ${activeTab === 'breathe' ? 'fill-primary/20' : ''}`} strokeWidth={1.5} />
          <span className="font-label text-[10px] tracking-widest uppercase">{t('nav.breathe')}</span>
        </button>

        <button 
          onClick={() => setActiveTab('rhythms')}
          className={`flex flex-col items-center justify-center px-5 py-2 transition-colors relative z-10 group ${activeTab === 'rhythms' ? 'text-primary' : 'text-outline hover:text-on-surface'}`}
        >
          {activeTab === 'rhythms' && <div className="absolute inset-0 bg-primary/10 rounded-none -z-10" />}
          <Leaf className={`mb-1 w-6 h-6 duration-300 group-active:scale-95 ${activeTab === 'rhythms' ? 'fill-primary/20' : ''}`} strokeWidth={1.5} />
          <span className="font-label text-[10px] tracking-widest uppercase">{t('nav.cycles')}</span>
        </button>

        <button 
          onClick={() => setActiveTab('garden')}
          className={`flex flex-col items-center justify-center px-5 py-2 transition-colors relative z-10 group ${activeTab === 'garden' ? 'text-primary' : 'text-outline hover:text-on-surface'}`}
        >
          {activeTab === 'garden' && <div className="absolute inset-0 bg-primary/10 rounded-none -z-10" />}
          <Flower className={`mb-1 w-6 h-6 duration-300 group-active:scale-95 ${activeTab === 'garden' ? 'fill-primary/20' : ''}`} strokeWidth={1.5} />
          <span className="font-label text-[10px] tracking-widest uppercase">{t('nav.garden')}</span>
        </button>

        <button 
          onClick={() => setIsSummoning(true)}
          className={`flex flex-col items-center justify-center px-5 py-2 transition-colors relative z-10 group text-outline hover:text-on-surface`}
        >
          <Moon className="mb-1 w-6 h-6 duration-300 group-active:scale-95" strokeWidth={1.5} />
          <span className="font-label text-[10px] tracking-widest uppercase">{t('nav.rest')}</span>
        </button>
      </nav>
    </div>
  );
}


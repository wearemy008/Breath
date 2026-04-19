import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh';

interface Translations {
  [key: string]: {
    en: string;
    zh: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.breathe': { en: 'Breathe', zh: '呼吸' },
  'nav.cycles': { en: 'Cycles', zh: '周期' },
  'nav.garden': { en: 'Garden', zh: '花园' },
  'nav.rest': { en: 'Rest', zh: '休憩' },
  // Breathe
  'breathe.title': { en: 'Breathe.', zh: '呼吸.' },
  'breathe.btn': { en: 'Seed', zh: '播种' },
  'breathe.inhale': { en: 'Inhale...', zh: '吸气...' },
  'breathe.hold': { en: 'Hold.', zh: '屏息.' },
  'breathe.exhale': { en: 'Exhale...', zh: '呼气...' },
  'breathe.reset': { en: 'Return', zh: '归源' },
  // Shared
  'header.title': { en: 'Observatory', zh: '观象台' },
  // Rhythms
  'rhythms.title': { en: 'Your Rhythms', zh: '你的节律' },
  'rhythms.desc': { en: 'Adjust the environmental flow of your sanctuary. Soften the transitions and align your space with natural cycles.', zh: '调节空间的环境流动。柔和过渡，让你的空间与自然节律同步。' },
  'rhythms.morning.title': { en: 'Morning Light', zh: '晨光' },
  'rhythms.morning.dawn': { en: 'Dawn', zh: '破晓' },
  'rhythms.morning.noon': { en: 'High Noon', zh: '正午' },
  'rhythms.morning.intensity': { en: 'Intensity of morning awakening', zh: '清晨苏醒的强度' },
  'rhythms.morning.wake': { en: 'Gradual Wake', zh: '循序渐醒' },
  'rhythms.morning.wakeDesc': { en: 'Slowly increase light over 30 mins', zh: '30分钟内缓慢增加亮度' },
  'rhythms.morning.chimes': { en: 'Birdsong Chimes', zh: '鸟鸣风铃' },
  'rhythms.morning.chimesDesc': { en: 'Subtle audio cues at sunrise', zh: '日出的微妙声音提示' },
  'rhythms.quote': { en: '"Your morning rhythm is currently set to gently align with local sunrise."', zh: '"你的早晨节律已设定为与当地日出轻柔同步。"' },
  'rhythms.evening.title': { en: 'Evening Rest', zh: '向晚休憩' },
  'rhythms.evening.dusk': { en: 'Dusk', zh: '黄昏' },
  'rhythms.evening.midnight': { en: 'Midnight', zh: '子夜' },
  'rhythms.evening.pacing': { en: 'Pacing of evening dimming', zh: '傍晚变暗的节奏' },
  'rhythms.evening.blue': { en: 'Blue Light Filter', zh: '蓝光滤镜' },
  'rhythms.evening.blueDesc': { en: 'Warm tones dominate after dusk', zh: '黄昏后暖色调主导' },
  'rhythms.evening.silence': { en: 'Silence Notifications', zh: '静音通知' },
  'rhythms.evening.silenceDesc': { en: 'Mute all non-essential alerts', zh: '静音所有非必要警报' },
  'rhythms.sync.title': { en: 'Sync with Nature', zh: '与自然同步' },
  'rhythms.sync.desc': { en: 'Allow the app to automatically adjust these sliders based on your current geographical location and season.', zh: '允许应用根据当前的地理位置和季节自动调节滑块。' },
  'rhythms.sync.btn': { en: 'Enable Auto-Sync', zh: '启用自动同步' },
  'rhythms.sync.active': { en: 'Auto-Sync is Active', zh: '自动同步已启用' },
  // Garden
  'garden.title': { en: 'The Garden', zh: '精神花园' },
  'garden.desc': { en: 'A quiet reflection of your focused moments. Watch your intentions take root.', zh: '对专注时刻的宁静反思。凝视你的意图生根发芽。' },
  'garden.stats.time': { en: 'Time Cultivated', zh: '培育时长' },
  'garden.stats.seeds': { en: 'New Seeds', zh: '新种子' },
  'garden.oak.title': { en: 'Morning Oak', zh: '晨间橡树' },
  'garden.oak.desc': { en: 'Grown during deep work sessions.', zh: '在深度专注工作期间生长。' },
  'garden.fern.title': { en: 'Fern', zh: '蕨类' },
  'garden.fern.desc': { en: 'Reading hours', zh: '阅读时间' },
  'garden.moss.title': { en: 'Moss', zh: '青苔' },
  'garden.moss.desc': { en: 'Meditation', zh: '冥想' },
  'garden.btn': { en: 'Begin Disconnect', zh: '开始断连' },
  'garden.focus.active': { en: 'Growing...', zh: '生长中...' },
  'garden.focus.stop': { en: 'End Disconnect', zh: '结束断连' },
  'garden.focus.min': { en: 'min', zh: '分钟' },
  'garden.focus.sec': { en: 'sec', zh: '秒' },
  // Summoning
  'summoning.title': { en: 'What do you need gently resolved?', zh: '你需要温柔地解决什么？' },
  'summoning.resolving': { en: 'Gently resolving...', zh: '正温柔地化解...' },
  'summoning.placeholder': { en: 'Speak softly...', zh: '轻声说...' },
  'summoning.suggest1': { en: 'Draft a calm response', zh: '起草一份平静的回复' },
  'summoning.suggest2': { en: 'Summarize my thoughts', zh: '总结我的想法' },
  'summoning.suggest3': { en: 'Find quiet places', zh: '寻一片安静之所' },
  'summoning.clear': { en: 'Clear Space', zh: '清空思绪' }
};

export interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  toggleLang: () => {},
  t: (key) => key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('en');
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'zh' : 'en'));
  const t = (key: string) => translations[key]?.[lang] || key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => useContext(LanguageContext);

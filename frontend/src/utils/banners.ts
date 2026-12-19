import type { SpotlightTheme } from '../types/store';

export interface SpotlightThemeConfig {
  id: SpotlightTheme;
  labelEn: string;
  labelTa: string;
  cardClass: string;
  subtitleClass: string;
  ctaClass: string;
  swatchClass: string;
}

export const SPOTLIGHT_THEMES: SpotlightThemeConfig[] = [
  {
    id: 'green',
    labelEn: 'Green',
    labelTa: 'பச்சை',
    cardClass: 'bg-[#1E6A1C] text-white',
    subtitleClass: 'text-white/85',
    ctaClass: 'bg-white text-[#15571E]',
    swatchClass: 'bg-[#1E6A1C]'
  },
  {
    id: 'amber',
    labelEn: 'Cream Gold',
    labelTa: 'பொன்னிறம்',
    cardClass: 'border border-amber-200 bg-[#FEF3C7] text-[#78350F]',
    subtitleClass: 'text-[#92400E]',
    ctaClass: 'bg-white text-[#92400E] shadow-sm',
    swatchClass: 'bg-[#FDE68A] border border-amber-400'
  },
  {
    id: 'orange',
    labelEn: 'Orange',
    labelTa: 'ஆரஞ்சு',
    cardClass: 'bg-[#C2410C] text-white',
    subtitleClass: 'text-orange-100/90',
    ctaClass: 'bg-white text-[#9A3412]',
    swatchClass: 'bg-[#EA580C]'
  },
  {
    id: 'crimson',
    labelEn: 'Spice Red',
    labelTa: 'சிவப்பு',
    cardClass: 'bg-[#991B1B] text-white',
    subtitleClass: 'text-rose-100/90',
    ctaClass: 'bg-white text-[#991B1B]',
    swatchClass: 'bg-[#B91C1C]'
  },
  {
    id: 'teal',
    labelEn: 'Teal',
    labelTa: 'டீல் நீலம்',
    cardClass: 'bg-[#0F766E] text-white',
    subtitleClass: 'text-teal-100/90',
    ctaClass: 'bg-white text-[#0F766E]',
    swatchClass: 'bg-[#0D9488]'
  },
  {
    id: 'indigo',
    labelEn: 'Royal Blue',
    labelTa: 'நீலம்',
    cardClass: 'bg-[#1E3A8A] text-white',
    subtitleClass: 'text-blue-100/90',
    ctaClass: 'bg-white text-[#1E3A8A]',
    swatchClass: 'bg-[#2563EB]'
  },
  {
    id: 'purple',
    labelEn: 'Plum',
    labelTa: 'ஊதா',
    cardClass: 'bg-[#6B21A8] text-white',
    subtitleClass: 'text-purple-100/90',
    ctaClass: 'bg-white text-[#6B21A8]',
    swatchClass: 'bg-[#7E22CE]'
  },
  {
    id: 'slate',
    labelEn: 'Charcoal',
    labelTa: 'சாம்பல்',
    cardClass: 'bg-[#334155] text-white',
    subtitleClass: 'text-slate-200/90',
    ctaClass: 'bg-white text-[#1E293B]',
    swatchClass: 'bg-[#334155]'
  }
];

const EXTRA_THEMES: Record<string, SpotlightThemeConfig> = {
  forest: {
    id: 'forest',
    labelEn: 'Deep Pine',
    labelTa: 'அடர் பச்சை',
    cardClass: 'bg-[#14532D] text-white',
    subtitleClass: 'text-white/85',
    ctaClass: 'bg-white text-[#14532D]',
    swatchClass: 'bg-[#14532D]'
  },
  emerald: {
    id: 'emerald',
    labelEn: 'Emerald',
    labelTa: 'மரகதம்',
    cardClass: 'bg-[#15571E] text-white',
    subtitleClass: 'text-emerald-100/90',
    ctaClass: 'bg-white text-[#15571E]',
    swatchClass: 'bg-[#15571E]'
  }
};

export function getSpotlightThemeStyle(theme?: SpotlightTheme): SpotlightThemeConfig {
  return (
    SPOTLIGHT_THEMES.find((t) => t.id === theme) ||
    (theme ? EXTRA_THEMES[theme] : undefined) ||
    SPOTLIGHT_THEMES[0]
  );
}

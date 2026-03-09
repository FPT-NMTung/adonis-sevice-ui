import type React from 'react';

export type ColorPalette = Record<string, string>;

/**
 * Converts a ColorPalette (CSS variable name → hex value map) into a
 * React.CSSProperties object suitable for use as a `style` prop.
 * Placing this on a container element overrides the primary-* CSS variables
 * for all descendants, effectively switching the entire theme.
 */
export function buildThemeStyle(palette: ColorPalette): React.CSSProperties {
  return palette as React.CSSProperties;
}

// ─── Palettes ────────────────────────────────────────────────────────────────

/** Default: Soft rose-pink (Dashboard) */
export const pinkPalette: ColorPalette = {
  '--color-primary-25':   '#fff8fb',
  '--color-primary-50':   '#fef0f6',
  '--color-primary-100':  '#fce3ef',
  '--color-primary-200':  '#f8cadf',
  '--color-primary-300':  '#f2a8cb',
  '--color-primary-400':  '#e98ab6',
  '--color-primary-500':  '#db6898',
  '--color-primary-600':  '#c24f81',
  '--color-primary-700':  '#a23b6a',
  '--color-primary-800':  '#822b54',
  '--color-primary-900':  '#611e3e',
  '--color-primary-1000': '#4a1530',
  '--color-primary-1100': '#350e22',
  '--color-primary-1200': '#230816',
  '--color-primary-1300': '#15040d',
  '--color-primary-1400': '#0c0208',
};

/** Blue (Chat) — Tailwind blue scale */
export const bluePalette: ColorPalette = {
  '--color-primary-25':   '#f0f9ff',
  '--color-primary-50':   '#eff6ff',
  '--color-primary-100':  '#dbeafe',
  '--color-primary-200':  '#bfdbfe',
  '--color-primary-300':  '#93c5fd',
  '--color-primary-400':  '#60a5fa',
  '--color-primary-500':  '#3b82f6',
  '--color-primary-600':  '#2563eb',
  '--color-primary-700':  '#1d4ed8',
  '--color-primary-800':  '#1e40af',
  '--color-primary-900':  '#1e3a8a',
  '--color-primary-1000': '#1a3480',
  '--color-primary-1100': '#152c70',
  '--color-primary-1200': '#0f2060',
  '--color-primary-1300': '#091545',
  '--color-primary-1400': '#050d30',
};

/** Emerald (Social Network) — Tailwind emerald scale */
export const emeraldPalette: ColorPalette = {
  '--color-primary-25':   '#f0fdf8',
  '--color-primary-50':   '#ecfdf5',
  '--color-primary-100':  '#d1fae5',
  '--color-primary-200':  '#a7f3d0',
  '--color-primary-300':  '#6ee7b7',
  '--color-primary-400':  '#34d399',
  '--color-primary-500':  '#10b981',
  '--color-primary-600':  '#059669',
  '--color-primary-700':  '#047857',
  '--color-primary-800':  '#065f46',
  '--color-primary-900':  '#064e3b',
  '--color-primary-1000': '#054035',
  '--color-primary-1100': '#03312a',
  '--color-primary-1200': '#022520',
  '--color-primary-1300': '#011a16',
  '--color-primary-1400': '#010f0d',
};

/** Amber (Finance) — Tailwind amber scale */
export const amberPalette: ColorPalette = {
  '--color-primary-25':   '#fffdf0',
  '--color-primary-50':   '#fffbeb',
  '--color-primary-100':  '#fef3c7',
  '--color-primary-200':  '#fde68a',
  '--color-primary-300':  '#fcd34d',
  '--color-primary-400':  '#fbbf24',
  '--color-primary-500':  '#f59e0b',
  '--color-primary-600':  '#d97706',
  '--color-primary-700':  '#b45309',
  '--color-primary-800':  '#92400e',
  '--color-primary-900':  '#78350f',
  '--color-primary-1000': '#632d0c',
  '--color-primary-1100': '#4d2308',
  '--color-primary-1200': '#381a06',
  '--color-primary-1300': '#241104',
  '--color-primary-1400': '#140902',
};

/** Purple (Blog) — Tailwind purple scale */
export const purplePalette: ColorPalette = {
  '--color-primary-25':   '#fdf8ff',
  '--color-primary-50':   '#faf5ff',
  '--color-primary-100':  '#f3e8ff',
  '--color-primary-200':  '#e9d5ff',
  '--color-primary-300':  '#d8b4fe',
  '--color-primary-400':  '#c084fc',
  '--color-primary-500':  '#a855f7',
  '--color-primary-600':  '#9333ea',
  '--color-primary-700':  '#7e22ce',
  '--color-primary-800':  '#6b21a8',
  '--color-primary-900':  '#581c87',
  '--color-primary-1000': '#4a1870',
  '--color-primary-1100': '#3b1258',
  '--color-primary-1200': '#2d0d42',
  '--color-primary-1300': '#1e082e',
  '--color-primary-1400': '#12051c',
};

/** Gray (Settings) — Tailwind gray scale */
export const grayPalette: ColorPalette = {
  '--color-primary-25':   '#fafafa',
  '--color-primary-50':   '#f9fafb',
  '--color-primary-100':  '#f3f4f6',
  '--color-primary-200':  '#e5e7eb',
  '--color-primary-300':  '#d1d5db',
  '--color-primary-400':  '#9ca3af',
  '--color-primary-500':  '#6b7280',
  '--color-primary-600':  '#4b5563',
  '--color-primary-700':  '#374151',
  '--color-primary-800':  '#1f2937',
  '--color-primary-900':  '#111827',
  '--color-primary-1000': '#0e1520',
  '--color-primary-1100': '#0b1018',
  '--color-primary-1200': '#080c12',
  '--color-primary-1300': '#05080c',
  '--color-primary-1400': '#020406',
};

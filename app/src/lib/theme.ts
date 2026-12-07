export type ResolvedTheme = 'dark' | 'light';

/** 地图与 JS 侧使用的主题调色板（与 index.css 的 CSS 变量保持一致） */
export interface MapPalette {
  sphere: string;
  sphereStroke: string;
  graticule: string;
  unknown: string;
  countryBorder: string;
  hoverStroke: string;
  selectStroke: string;
  accent: string;
  good: string;
  warn: string;
  bad: string;
}

export const MAP_PALETTES: Record<ResolvedTheme, MapPalette> = {
  dark: {
    sphere: '#070d1a',
    sphereStroke: '#1a2540',
    graticule: '#101a30',
    unknown: '#0c1220',
    countryBorder: '#050810',
    hoverStroke: '#22d3ee',
    selectStroke: '#e8f6ff',
    accent: '#22d3ee',
    good: '#34d399',
    warn: '#fbbf24',
    bad: '#f87171',
  },
  light: {
    sphere: '#dbe6f3',
    sphereStroke: '#b9c8dd',
    graticule: '#c6d3e5',
    unknown: '#e3eaf3',
    countryBorder: '#f2f5f9',
    hoverStroke: '#0899b3',
    selectStroke: '#0b3b52',
    accent: '#0899b3',
    good: '#0d9d6c',
    warn: '#d1940a',
    bad: '#e04e4e',
  },
};

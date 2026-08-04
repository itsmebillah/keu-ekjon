export interface Theme {
  id: string
  nameBn: string
  nameEn: string
  nightBg: string
  nightSoft: string
  paperBg: string
  inkColor: string
  plumAccent: string
  goldAccent: string
  gradientText: string
  ambientClass: string
}

export const THEMES: Record<string, Theme> = {
  midnight: {
    id: 'midnight',
    nameBn: 'গভীর রাত (Midnight)',
    nameEn: 'Midnight',
    nightBg: '#0a0a12',
    nightSoft: '#12111c',
    paperBg: '#fffaf0',
    inkColor: '#2f271f',
    plumAccent: '#7c3f68',
    goldAccent: '#c69b59',
    gradientText: 'linear-gradient(110deg,#fffaf0 5%,#e8bad5 50%,#c9b6ef)',
    ambientClass: 'bg-radial-midnight',
  },
  rain: {
    id: 'rain',
    nameBn: 'শ্রাবণের মেঘ (Rain)',
    nameEn: 'Rain',
    nightBg: '#09131a',
    nightSoft: '#101d26',
    paperBg: '#f2f7f9',
    inkColor: '#1c2833',
    plumAccent: '#3b6e8c',
    goldAccent: '#7fa3b8',
    gradientText: 'linear-gradient(110deg,#eef6f9 5%,#9bbcd0 50%,#6a93ad)',
    ambientClass: 'bg-radial-rain',
  },
  romantic: {
    id: 'romantic',
    nameBn: 'গোলাপী সন্ধ্যা (Romantic)',
    nameEn: 'Romantic',
    nightBg: '#170a14',
    nightSoft: '#241020',
    paperBg: '#fff5f7',
    inkColor: '#361b2b',
    plumAccent: '#9e4b7a',
    goldAccent: '#d488ab',
    gradientText: 'linear-gradient(110deg,#fff5f8 5%,#f2a7ca 50%,#d96e9e)',
    ambientClass: 'bg-radial-romantic',
  },
  coffee: {
    id: 'coffee',
    nameBn: 'কফি টেবিল (Coffee)',
    nameEn: 'Coffee',
    nightBg: '#120d0a',
    nightSoft: '#1c1511',
    paperBg: '#f7f1e5',
    inkColor: '#33241b',
    plumAccent: '#8a5a3c',
    goldAccent: '#c49a6c',
    gradientText: 'linear-gradient(110deg,#fcf7ee 5%,#d4a779 50%,#a67346)',
    ambientClass: 'bg-radial-coffee',
  },
  nature: {
    id: 'nature',
    nameBn: 'সবুজ বনছায়া (Nature)',
    nameEn: 'Nature',
    nightBg: '#08140c',
    nightSoft: '#101e14',
    paperBg: '#f4f7f2',
    inkColor: '#1d2b20',
    plumAccent: '#3d7a52',
    goldAccent: '#88b394',
    gradientText: 'linear-gradient(110deg,#f2f7f3 5%,#90c29f 50%,#548f66)',
    ambientClass: 'bg-radial-nature',
  },
  minimal: {
    id: 'minimal',
    nameBn: 'শান্ত সাদা-কালো (Minimal)',
    nameEn: 'Minimal',
    nightBg: '#0d0d0d',
    nightSoft: '#171717',
    paperBg: '#fafafa',
    inkColor: '#1a1a1a',
    plumAccent: '#525252',
    goldAccent: '#a3a3a3',
    gradientText: 'linear-gradient(110deg,#ffffff 5%,#d4d4d4 50%,#a3a3a3)',
    ambientClass: 'bg-radial-minimal',
  },
}

export const DEFAULT_THEME = THEMES.midnight

export function getActiveTheme(): Theme {
  if (typeof window === 'undefined') return DEFAULT_THEME
  const saved = localStorage.getItem('keu-ekjon-theme')
  return (saved && THEMES[saved]) || DEFAULT_THEME
}

export function setActiveTheme(themeId: string): Theme {
  const theme = THEMES[themeId] || DEFAULT_THEME
  if (typeof window !== 'undefined') {
    localStorage.setItem('keu-ekjon-theme', theme.id)
    document.documentElement.setAttribute('data-theme', theme.id)
  }
  return theme
}

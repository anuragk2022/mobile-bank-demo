// LSG Bank mobile theme: neutral and quiet, with coral kept for charts and small accents.
export const C = {
  bg: '#F6F5F3',
  surface: '#FFFFFF',
  surfaceAlt: '#F6F5F3',
  ink: '#141211',
  muted: '#78716C',
  faint: '#A8A29E',
  line: 'rgba(20,18,17,0.06)',
  lineStrong: 'rgba(20,18,17,0.10)',
  brand: '#2B2725',
  brand2: '#E5484D',
  brandHover: '#C4282E',
  brandSoft: '#F3F1EF',
  brandTint: 'rgba(20,18,17,0.05)',
  brandBorder: '#F3F1EF',
  peach: '#FF9A76',
  green: '#2F9E5B',
  greenSoft: 'rgba(47,158,91,0.10)',
  // On the dark ink band
  greenOnInk: '#6FD39A',
  redOnInk: '#F59595',
  inkText: 'rgba(255,255,255,0.6)',
  inkFill: 'rgba(255,255,255,0.08)',
  red: '#D93A40',
  amber: '#B7791F',
  amberSoft: '#FDF3E1',
}

export const R = { sm: 10, md: 14, lg: 22, xl: 28, pill: 999 }

export const shadow = {
  shadowColor: '#1C1410',
  shadowOpacity: 0.05,
  shadowRadius: 20,
  shadowOffset: { width: 0, height: 8 },
  elevation: 2,
}

export const font = {
  display: { fontWeight: '700' as const, letterSpacing: -0.6, color: C.ink },
  title: { fontSize: 16, fontWeight: '600' as const, letterSpacing: -0.3, color: '#000000' },
  body: { fontSize: 14, color: C.ink },
  small: { fontSize: 12.5, color: C.muted },
  label: { fontSize: 11.5, fontWeight: '600' as const, letterSpacing: 0.8, textTransform: 'uppercase' as const, color: C.muted },
}

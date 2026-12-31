// The look of the app. The values come from Figma; see
// .claude/skills/figma-ui/references/tokens.md

export const colors = {
  ink: '#24212e',
  muted: '#625d70',
  violet: '#533b78',
  lavender: '#f0eaf3',
  canvas: '#f8f6fe',
  white: '#ffffff',
  border: '#dcdbdd',
  disabled: '#e5e2e9',
  black: '#000000',
  mintLight: '#e4f2eb',
  mintSoft: '#b1d4c5',
  mintMid: '#7eb39e',
  mintDeep: '#376c59',
  peachLight: '#fae9e4',
  peachSoft: '#ebb8aa',
  peachMid: '#d99183',
  peachDeep: '#a94e40',
  yellowLight: '#f9f4ed',
  yellowSoft: '#ebd08c',
  yellowMid: '#d5ac50',
  yellowDeep: '#8a651c',
  violetSoft: '#bfaed3',
} as const;

// The fonts are built into the app by the expo-font plugin in app.json.
// A new family or weight must be added there too.
const fraunces = 'Fraunces';
const manrope = 'Manrope';
const regular = '400';
const semiBold = '600';
const bold = '700';

export const text = {
  display: { fontFamily: fraunces, fontWeight: regular, fontSize: 40, lineHeight: 49 },
  title: { fontFamily: fraunces, fontWeight: semiBold, fontSize: 32, lineHeight: 39 },
  cardTitle: { fontFamily: fraunces, fontWeight: regular, fontSize: 25, lineHeight: 31 },
  sheetTitle: { fontFamily: fraunces, fontWeight: regular, fontSize: 24, lineHeight: 30 },
  quote: { fontFamily: fraunces, fontWeight: semiBold, fontSize: 24, lineHeight: 30 },
  quoteSmall: { fontFamily: fraunces, fontWeight: regular, fontSize: 20, lineHeight: 25 },
  heading: { fontFamily: manrope, fontWeight: bold, fontSize: 20, lineHeight: 27 },
  strong: { fontFamily: manrope, fontWeight: bold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: manrope, fontWeight: regular, fontSize: 16, lineHeight: 22 },
  action: { fontFamily: manrope, fontWeight: bold, fontSize: 15, lineHeight: 20 },
  support: { fontFamily: manrope, fontWeight: regular, fontSize: 15, lineHeight: 20 },
  message: { fontFamily: manrope, fontWeight: regular, fontSize: 15, lineHeight: 22 },
  smallStrong: { fontFamily: manrope, fontWeight: bold, fontSize: 14, lineHeight: 19 },
  small: { fontFamily: manrope, fontWeight: regular, fontSize: 14, lineHeight: 19 },
  help: { fontFamily: manrope, fontWeight: regular, fontSize: 13, lineHeight: 18 },
  label: { fontFamily: manrope, fontWeight: bold, fontSize: 12, lineHeight: 16 },
} as const;

export const space = {
  s4: 4,
  s8: 8,
  s12: 12,
  s16: 16,
  s24: 24,
  s32: 32,
  s48: 48,
} as const;

export const radius = {
  r6: 6,
  r8: 8,
  r12: 12,
  r16: 16,
  r24: 24,
  round: 999,
} as const;

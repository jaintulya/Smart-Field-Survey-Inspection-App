// ─────────────────────────────────────────────────────────────────────────────
// FIELD OS — Enterprise Design System
// ─────────────────────────────────────────────────────────────────────────────

export const colors = {
  // ── Canvas layers ────────────────────────────────────────────────────────
  canvas:   '#F8F7F4',   // bright warm off-white page background
  base:     '#FFFFFF',   // card backgrounds — pure white
  surface:  '#FFFFFF',   // input bg, inner cards
  elevated: '#F3F1EE',   // hover/active states

  // ── Signature accent ────────────────────────────────────────────────────
  primary:      '#2F3B45',   // dark charcoal — main brand
  primaryDark:  '#1F2933',
  primaryBg:    'rgba(47, 59, 69, 0.06)',
  primaryGlow:  'rgba(47, 59, 69, 0.10)',

  accent:     '#DC6B3E',   // vibrant copper-orange — highlights & icons
  accentBg:   'rgba(220, 107, 62, 0.10)',
  accentGlow: 'rgba(220, 107, 62, 0.18)',

  // ── Module identity colors ───────────────────────────────────────────────
  violet:     '#8B6FB8',
  violetBg:   'rgba(139, 111, 184, 0.10)',
  violetGlow: 'rgba(139, 111, 184, 0.18)',

  amber:     '#D99A2E',
  amberBg:   'rgba(217, 154, 46, 0.10)',
  amberGlow: 'rgba(217, 154, 46, 0.18)',

  sky:       '#5A99C4',
  skyBg:     'rgba(90, 153, 196, 0.10)',
  skyGlow:   'rgba(90, 153, 196, 0.18)',

  // ── Semantic colors ──────────────────────────────────────────────────────
  success:     '#5AAA6E',
  successBg:   'rgba(90, 170, 110, 0.10)',
  successGlow: 'rgba(90, 170, 110, 0.16)',

  warning:     '#D99A2E',
  warningBg:   'rgba(217, 154, 46, 0.10)',
  warningGlow: 'rgba(217, 154, 46, 0.16)',

  danger:     '#D95C5C',
  dangerDark: '#BC4646',
  dangerBg:   'rgba(217, 92, 92, 0.10)',
  dangerGlow: 'rgba(217, 92, 92, 0.18)',

  // ── Text hierarchy ───────────────────────────────────────────────────────
  textPrimary:   '#1A232E',
  textSecondary: '#6B7280',
  textMuted:     '#9CA3AF',

  // ── UI chrome ────────────────────────────────────────────────────────────
  border:       '#E5E0D6',
  borderActive: '#DC6B3E',
  divider:      '#EBE6DC',
  overlay:      'rgba(0, 0, 0, 0.35)',

  // ── Legacy aliases ─────────────────────────────────────────────────────
  secondary: '#F8F7F4',
  card:      '#FFFFFF',
  bg:        '#F8F7F4',

  // ── Avatar color rotation ────────────────────────────────────────────────
  avatarColors: ['#DC6B3E','#5AAA6E','#5A99C4','#8B6FB8','#D99A2E','#6B7280'],
} as const;

// ── Make Colors alias available for legacy imports ─────────────────────────
export const Colors = colors;

// ─────────────────────────────────────────────────────────────────────────────
// SPACING — strict 8pt grid
// ─────────────────────────────────────────────────────────────────────────────
export const spacing = {
  xs:   4,
  sm:   8,
  md:   16,
  lg:   20,
  xl:   24,
  xxl:  32,
  xxxl: 48,
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// RADIUS
// ─────────────────────────────────────────────────────────────────────────────
export const radius = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  24,
  full: 9999,
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// TYPOGRAPHY — Brutally clear hierarchy
// ─────────────────────────────────────────────────────────────────────────────
export const typography = {
  hero:        { fontSize: 36, fontWeight: '800' as const, lineHeight: 44, letterSpacing: -1.5 },
  h1:          { fontSize: 32, fontWeight: '800' as const, lineHeight: 40, letterSpacing: -1.0 },
  h2:          { fontSize: 26, fontWeight: '700' as const, lineHeight: 34, letterSpacing: -0.5 },
  h3:          { fontSize: 20, fontWeight: '700' as const, lineHeight: 28, letterSpacing: -0.3 },
  h4:          { fontSize: 17, fontWeight: '600' as const, lineHeight: 24 },
  body:        { fontSize: 15, fontWeight: '400' as const, lineHeight: 24 },
  bodyBold:    { fontSize: 15, fontWeight: '600' as const, lineHeight: 24 },
  caption:     { fontSize: 13, fontWeight: '400' as const, lineHeight: 20 },
  captionBold: { fontSize: 13, fontWeight: '600' as const, lineHeight: 20 },
  small:       { fontSize: 11, fontWeight: '400' as const, lineHeight: 16 },
  smallBold:   { fontSize: 11, fontWeight: '600' as const, lineHeight: 16 },
  label:       { fontSize: 11, fontWeight: '700' as const, lineHeight: 16, letterSpacing: 0.8 },
  stat:        { fontSize: 42, fontWeight: '900' as const, lineHeight: 48, letterSpacing: -1.5 },
  mono:        { fontSize: 15, fontWeight: '500' as const, fontVariant: ['tabular-nums'] as any },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SHADOWS — colored glow system (not flat grey)
// ─────────────────────────────────────────────────────────────────────────────
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  // Colored glow shadows
  accent: {
    shadowColor: '#DC6B3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  violet: {
    shadowColor: '#8B6FB8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  amber: {
    shadowColor: '#D99A2E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  rose: {
    shadowColor: '#D95C5C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  xl: {
    shadowColor: '#2F3B45',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// GRADIENTS — rich, intentional multi-stop gradients
// ─────────────────────────────────────────────────────────────────────────────
export const gradients = {
  // Primary brand
  primary:      ['#2F3B45', '#1F2933'] as const,
  primaryDeep:  ['#1F2933', '#141C24'] as const,

  // Module identities
  camera:       ['#8B6FB8', '#6B4E96'] as const,
  location:     ['#D99A2E', '#B87D20'] as const,
  contacts:     ['#5A99C4', '#3E78A0'] as const,
  clipboard:    ['#DC6B3E', '#B8532E'] as const,

  // Dashboard quick actions (full-bleed)
  qaSurvey:     ['#DC6B3E', '#B8532E', '#96401E'] as const,
  qaCamera:     ['#8B6FB8', '#6B4E96', '#503572'] as const,
  qaLocation:   ['#D99A2E', '#B87D20', '#966214'] as const,
  qaContacts:   ['#5A99C4', '#3E78A0', '#285A7A'] as const,

  // Navigation/chrome
  dark:         ['#F8F7F4', '#FFFFFF'] as const,
  hero:         ['#F8F7F4', '#F3F1EE'] as const,

  // Danger
  danger:       ['#D95C5C', '#BC4646'] as const,

  // Success
  success:      ['#5AAA6E', '#429058'] as const,

  // Legacy aliases
  accent:       ['#DC6B3E', '#B8532E'] as const,
  card:         ['#FFFFFF', '#F3F1EE'] as const,
  dark2:        ['#F8F7F4', '#FFFFFF'] as const,
  primaryLight: ['#2F3B45', '#4A5A6A'] as const,
} as const;

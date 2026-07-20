// ─────────────────────────────────────────────────────────────────────────────
// FIELD OS — Pastel Light Design System
// ─────────────────────────────────────────────────────────────────────────────

export const colors = {
  // ── Canvas layers ────────────────────────────────────────────────────────
  canvas:   '#F0F2F5',   // page background — pastel gray
  base:     '#FFFFFF',   // card backgrounds
  surface:  '#F8F9FA',   // input bg, inner cards
  elevated: '#E8ECF0',   // hover/active states

  // ── Signature accent ────────────────────────────────────────────────────
  primary:      '#00C896',   // electric teal
  primaryDark:  '#00A87A',
  primaryBg:    'rgba(0, 200, 150, 0.10)',
  primaryGlow:  'rgba(0, 200, 150, 0.18)',

  // ── Module identity colors ───────────────────────────────────────────────
  violet:     '#8B5CF6',
  violetBg:   'rgba(139, 92, 246, 0.10)',
  violetGlow: 'rgba(139, 92, 246, 0.18)',

  amber:     '#F59E0B',
  amberBg:   'rgba(245, 158, 11, 0.10)',
  amberGlow: 'rgba(245, 158, 11, 0.18)',

  sky:     '#38BDF8',
  skyBg:   'rgba(56, 189, 248, 0.10)',
  skyGlow: 'rgba(56, 189, 248, 0.18)',

  // ── Semantic colors ──────────────────────────────────────────────────────
  success:     '#00C896',
  successBg:   'rgba(0, 200, 150, 0.10)',
  successGlow: 'rgba(0, 200, 150, 0.15)',

  warning:     '#F59E0B',
  warningBg:   'rgba(245, 158, 11, 0.10)',
  warningGlow: 'rgba(245, 158, 11, 0.15)',

  danger:     '#FB7185',
  dangerDark: '#F43F5E',
  dangerBg:   'rgba(251, 113, 133, 0.10)',
  dangerGlow: 'rgba(251, 113, 133, 0.18)',

  // ── Text hierarchy ───────────────────────────────────────────────────────
  textPrimary:   '#1A202C',  // near-black
  textSecondary: '#4A5568',  // muted gray
  textMuted:     '#A0AEC0',  // light gray

  // ── UI chrome ────────────────────────────────────────────────────────────
  border:       'rgba(0, 0, 0, 0.08)',
  borderActive: 'rgba(0, 200, 150, 0.50)',
  divider:      'rgba(0, 0, 0, 0.05)',
  overlay:      'rgba(0, 0, 0, 0.40)',

  // ── Legacy aliases ─────────────────────────────────────────────────────
  secondary: '#F0F2F5',
  accent:    '#8B5CF6',
  card:      '#FFFFFF',
  bg:        '#F0F2F5',

  // ── Avatar color rotation (6 colors by letter) ───────────────────────────
  avatarColors: ['#00C896','#8B5CF6','#38BDF8','#F59E0B','#FB7185','#A78BFA'],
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
  teal: {
    shadowColor: '#00C896',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
  violet: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
  amber: {
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 5,
  },
  rose: {
    shadowColor: '#FB7185',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
  xl: {
    shadowColor: '#00C896',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// GRADIENTS — rich, intentional multi-stop gradients
// ─────────────────────────────────────────────────────────────────────────────
export const gradients = {
  // Primary brand
  primary:      ['#00C896', '#00A87A'] as const,
  primaryDeep:  ['#00D4A4', '#00916A'] as const,

  // Module identities
  camera:       ['#8B5CF6', '#6D28D9'] as const,
  location:     ['#F59E0B', '#D97706'] as const,
  contacts:     ['#38BDF8', '#0284C7'] as const,
  clipboard:    ['#00C896', '#0891B2'] as const,

  // Dashboard quick actions (full-bleed)
  qaSurvey:     ['#00C896', '#059669', '#047857'] as const,
  qaCamera:     ['#8B5CF6', '#7C3AED', '#6D28D9'] as const,
  qaLocation:   ['#F59E0B', '#D97706', '#B45309'] as const,
  qaContacts:   ['#38BDF8', '#0EA5E9', '#0284C7'] as const,

  // Navigation/chrome
  dark:         ['#F0F2F5', '#FFFFFF'] as const,
  hero:         ['#F0F2F5', '#F8F9FA'] as const,

  // Danger
  danger:       ['#FB7185', '#F43F5E'] as const,

  // Legacy aliases
  accent:       ['#8B5CF6', '#6D28D9'] as const,
  card:         ['#FFFFFF', '#F8F9FA'] as const,
  dark2:        ['#F0F2F5', '#F8F9FA'] as const,
  primaryLight: ['#00C896', '#34D399'] as const,
} as const;

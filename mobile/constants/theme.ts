// ─────────────────────────────────────────────────────────────────────────────
// FIELD OS — Award-Winning Dark Design System
// Inspired by: Linear, Vercel, Stripe, NASA Mission Control
// ─────────────────────────────────────────────────────────────────────────────

export const colors = {
  // ── Canvas layers (3-level dark spatial depth) ──────────────────────────
  canvas:   '#162032',   // deepest — page background
  base:     '#1E293B',   // card backgrounds
  surface:  '#273548',   // input bg, inner cards, elevated
  elevated: '#334155',   // hover/active states

  // ── Signature accent ────────────────────────────────────────────────────
  primary:      '#00C896',   // electric teal — the ONE hero accent
  primaryDark:  '#00A87A',
  primaryBg:    'rgba(0, 200, 150, 0.12)',
  primaryGlow:  'rgba(0, 200, 150, 0.25)',

  // ── Module identity colors ───────────────────────────────────────────────
  violet:     '#8B5CF6',   // Camera
  violetBg:   'rgba(139, 92, 246, 0.12)',
  violetGlow: 'rgba(139, 92, 246, 0.25)',

  amber:     '#F59E0B',    // Location
  amberBg:   'rgba(245, 158, 11, 0.12)',
  amberGlow: 'rgba(245, 158, 11, 0.25)',

  sky:     '#38BDF8',      // Contacts
  skyBg:   'rgba(56, 189, 248, 0.12)',
  skyGlow: 'rgba(56, 189, 248, 0.25)',

  // ── Semantic colors ──────────────────────────────────────────────────────
  success:     '#00C896',
  successBg:   'rgba(0, 200, 150, 0.12)',
  successGlow: 'rgba(0, 200, 150, 0.20)',

  warning:     '#F59E0B',
  warningBg:   'rgba(245, 158, 11, 0.12)',
  warningGlow: 'rgba(245, 158, 11, 0.20)',

  danger:     '#FB7185',
  dangerDark: '#F43F5E',
  dangerBg:   'rgba(251, 113, 133, 0.12)',
  dangerGlow: 'rgba(251, 113, 133, 0.25)',

  // ── Text hierarchy ───────────────────────────────────────────────────────
  textPrimary:   '#F0F6FF',  // near-white, canvas white
  textSecondary: '#94A3B8',  // muted slate
  textMuted:     '#475569',  // very muted

  // ── UI chrome ────────────────────────────────────────────────────────────
  border:       'rgba(255, 255, 255, 0.08)',   // subtle light-on-dark border
  borderActive: 'rgba(0, 200, 150, 0.50)',    // teal active border
  divider:      'rgba(255, 255, 255, 0.06)',
  overlay:      'rgba(0, 0, 0, 0.75)',

  // ── Legacy aliases (keep compatibility) ─────────────────────────────────
  secondary: '#162032',
  accent:    '#8B5CF6',
  card:      '#1E293B',
  bg:        '#162032',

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
  dark:         ['#162032', '#1E293B'] as const,
  hero:         ['#162032', '#1C2538'] as const,

  // Danger
  danger:       ['#FB7185', '#F43F5E'] as const,

  // Legacy aliases
  accent:       ['#8B5CF6', '#6D28D9'] as const,
  card:         ['#1E293B', '#273548'] as const,
  dark2:        ['#162032', '#273548'] as const,
  primaryLight: ['#00C896', '#34D399'] as const,
} as const;

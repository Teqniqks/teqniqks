/**
 * ============================================================================
 * TEQNIQKS / ARCHITECTURAL SAAS THEME CONFIGURATION
 * ============================================================================
 * Light-first SaaS palette anchored in Teqniqks brand orange (#FF6C00),
 * crisp white, cool gray surfaces, and deep charcoal ink. Zero blue.
 */

export interface ThemeColors {
  accent: string; // #FF6C00 - Official Teqniqks brand orange
  accentStrong: string; // #C85000 - Accessible dark orange for text links on light bg
  accentHover: string; // #E65F00 - Primary CTA hover fill
  accentMuted: string; // rgba(255, 108, 0, 0.10) - Subtle orange tag tint
  bgCanvas: string; // #FFFFFF - Primary crisp white ground
  bgSurface: string; // #F5F6F8 - Cool light gray alternating band & UI frame
  bgElevated: string; // #FFFFFF - Elevated card surface over gray bands
  bgSubtle: string; // #ECEEF2 - Pill control & inactive tab surface
  bgInverse: string; // #111318 - Deep charcoal contrast cards & announcement bar
  bgInverseElevated: string; // #1C2028 - Interactive hover on inverse cards
  textPrimary: string; // #111318 - Primary charcoal ink
  textSecondary: string; // #4B5563 - Body copy gray
  textMuted: string; // #6B7280 - Secondary dual-tone headline & metadata gray
  textOnInverse: string; // #FFFFFF - Primary text on inverse cards
  textOnInverseMuted: string; // #D1D5DB - Secondary text on inverse cards
  borderHairline: string; // rgba(17, 19, 24, 0.10) - 1px architectural dividers
  borderBright: string; // rgba(17, 19, 24, 0.20) - Interactive card & button borders
  borderOnInverse: string; // rgba(255, 255, 255, 0.14) - Dividers inside inverse cards
  borderFocus: string; // #FF6C00 - Keyboard focus ring
}

export interface ThemeDefinition {
  id: string;
  name: string;
  description: string;
  colors: ThemeColors;
}

export const activeTheme: ThemeDefinition = {
  id: 'teqniqks-orange',
  name: 'Teqniqks Brand Orange',
  description:
    'Light-first SaaS palette with brand orange (#FF6C00), white, light gray, and charcoal ink.',
  colors: {
    accent: '#FF6C00',
    accentStrong: '#C85000',
    accentHover: '#E65F00',
    accentMuted: 'rgba(255, 108, 0, 0.10)',
    bgCanvas: '#FFFFFF',
    bgSurface: '#F5F6F8',
    bgElevated: '#FFFFFF',
    bgSubtle: '#ECEEF2',
    bgInverse: '#111318',
    bgInverseElevated: '#1C2028',
    textPrimary: '#111318',
    textSecondary: '#4B5563',
    textMuted: '#6B7280',
    textOnInverse: '#FFFFFF',
    textOnInverseMuted: '#D1D5DB',
    borderHairline: 'rgba(17, 19, 24, 0.10)',
    borderBright: 'rgba(17, 19, 24, 0.20)',
    borderOnInverse: 'rgba(255, 255, 255, 0.14)',
    borderFocus: '#FF6C00',
  },
};

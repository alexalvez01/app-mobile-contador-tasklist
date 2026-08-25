/**
 * UI/UX Pro Max Design Tokens for React Native
 * Accessibility Compliant (WCAG AAA/AA)
 */

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryContent: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  borderFocus: string;
  success: string;
  successLight: string;
  warning: string;
  warningLight: string;
  danger: string;
  dangerLight: string;
  shadow: string;
  cardOverlay: string;
}

export const lightColors: ThemeColors = {
  primary: '#4F46E5',        // Indigo 600
  primaryDark: '#4338CA',    // Indigo 700
  primaryLight: '#EEF2FF',   // Indigo 50
  primaryContent: '#FFFFFF',
  secondary: '#818CF8',      // Indigo 400
  background: '#F8FAFC',     // Slate 50
  surface: '#FFFFFF',        // Pure White
  surfaceSubtle: '#F1F5F9',  // Slate 100
  textPrimary: '#0F172A',    // Slate 900
  textSecondary: '#475569',  // Slate 600
  textMuted: '#94A3B8',      // Slate 400
  border: '#E2E8F0',         // Slate 200
  borderFocus: '#6366F1',    // Indigo 500
  success: '#10B981',        // Emerald 500
  successLight: '#ECFDF5',   // Emerald 50
  warning: '#F59E0B',        // Amber 500
  warningLight: '#FFFBEB',   // Amber 50
  danger: '#EF4444',         // Red 500
  dangerLight: '#FEF2F2',    // Red 50
  shadow: '#0F172A',
  cardOverlay: 'rgba(255, 255, 255, 0.8)',
};

export const darkColors: ThemeColors = {
  primary: '#6366F1',        // Indigo 500
  primaryDark: '#4F46E5',    // Indigo 600
  primaryLight: '#1E1B4B',   // Indigo 950
  primaryContent: '#FFFFFF',
  secondary: '#A5B4FC',      // Indigo 300
  background: '#0B0F19',     // Slate 950 Deep
  surface: '#151D2F',        // Elevated Dark Navy
  surfaceSubtle: '#1E293B',  // Slate 800
  textPrimary: '#F8FAFC',    // Slate 50
  textSecondary: '#CBD5E1',  // Slate 300
  textMuted: '#64748B',      // Slate 500
  border: '#2A364F',         // Slate 700 subtle
  borderFocus: '#818CF8',    // Indigo 400
  success: '#34D399',        // Emerald 400
  successLight: '#064E3B',   // Emerald 900
  warning: '#FBBF24',        // Amber 400
  warningLight: '#78350F',   // Amber 900
  danger: '#F87171',         // Red 400
  dangerLight: '#7F1D1D',    // Red 900
  shadow: '#000000',
  cardOverlay: 'rgba(21, 29, 47, 0.8)',
};

export const getThemeColors = (theme: ThemeMode): ThemeColors =>
  theme === 'dark' ? darkColors : lightColors;

export const typography = {
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    huge: 48,
    display: 64,
  },
  fontWeights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '800' as const,
  },
  lineHeights: {
    tight: 1.15,
    normal: 1.4,
    relaxed: 1.6,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
};

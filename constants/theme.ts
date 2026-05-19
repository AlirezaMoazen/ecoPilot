/**
 * ecoPilot Design System
 * Color palette: Blue, Lemon, Lime, Early Dawn, Gainsboro
 * Dark mode first with glassmorphism card style
 */

import { Platform } from 'react-native';

// === Brand Colors ===
export const EcoColors = {
  // Primary palette
  blue: '#4A90D9',
  blueDark: '#3A72AB',
  blueLight: '#6BABEF',
  
  lemon: '#F7E94A',
  lemonDark: '#D4C83E',
  lemonLight: '#FFF176',
  
  lime: '#A8E06C',
  limeDark: '#8BC34A',
  limeLight: '#C5E1A5',
  
  earlyDawn: '#FFF9E6',
  earlyDawnDark: '#FFF3CC',
  
  gainsboro: '#DCDCDC',
  gainsboroDark: '#B0B0B0',
  
  // Backgrounds
  navyBg: '#1B2838',
  navyBgLight: '#22344A',
  navyBgLighter: '#2A3F5A',
  cardBg: 'rgba(34, 52, 74, 0.85)',
  cardBgSolid: '#22344A',
  
  // Semantic
  success: '#A8E06C',
  warning: '#F7E94A',
  danger: '#FF6B6B',
  info: '#4A90D9',
  
  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#DCDCDC',
  textMuted: '#8899AA',
  textDark: '#1B2838',
  
  // Status
  online: '#A8E06C',
  offline: '#6B7B8D',
  highUsage: '#FF6B6B',
  mediumUsage: '#F7E94A',
  lowUsage: '#A8E06C',
};

// === Spacing Scale ===
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

// === Border Radius ===
export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 999,
};

// === Card Styles ===
export const CardStyle = {
  backgroundColor: EcoColors.cardBgSolid,
  borderRadius: Radius.lg,
  padding: Spacing.lg,
  borderWidth: 1,
  borderColor: 'rgba(74, 144, 217, 0.12)',
};

// === Legacy Colors export for compatibility ===
export const Colors = {
  light: {
    text: EcoColors.textPrimary,
    background: EcoColors.navyBg,
    tint: EcoColors.lime,
    icon: EcoColors.gainsboro,
    tabIconDefault: EcoColors.textMuted,
    tabIconSelected: EcoColors.lime,
  },
  dark: {
    text: EcoColors.textPrimary,
    background: EcoColors.navyBg,
    tint: EcoColors.lime,
    icon: EcoColors.gainsboro,
    tabIconDefault: EcoColors.textMuted,
    tabIconSelected: EcoColors.lime,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS UIFontDescriptorSystemDesignDefault */
    sans: 'system-ui',
    /** iOS UIFontDescriptorSystemDesignSerif */
    serif: 'ui-serif',
    /** iOS UIFontDescriptorSystemDesignRounded */
    rounded: 'ui-rounded',
    /** iOS UIFontDescriptorSystemDesignMonospaced */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

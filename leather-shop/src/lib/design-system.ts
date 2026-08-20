export const colors = {
  // Digikala-inspired Palette
  primary: {
    50: "#FEF3F2",
    100: "#FDE8E6",
    200: "#FBD5D1",
    300: "#F8AFA6",
    400: "#F47C6F",
    500: "#EF442B",      // Digikala Red
    600: "#E02B1A",
    700: "#C11E15",
    800: "#9C1A16",
    900: "#7D1916",
  },
  orange: {
    50: "#FFF4ED",
    100: "#FFE8D6",
    200: "#FFD1AD",
    300: "#FFB47A",
    400: "#FF9245",
    500: "#FF7A1A",      // Digikala Orange
    600: "#F0620A",
    700: "#D04A07",
    800: "#A93A0A",
    900: "#89310C",
  },
  neutral: {
    0: "#FFFFFF",
    50: "#FAFAFA",
    100: "#F5F5F5",
    200: "#E5E5E5",
    300: "#D4D4D4",
    400: "#A3A3A3",
    500: "#737373",
    600: "#525252",
    700: "#404040",
    800: "#262626",
    900: "#171717",
    950: "#0A0A0A",
  },
  success: {
    50: "#F0FDF4",
    100: "#DCFCE7",
    500: "#22C55E",
    600: "#16A34A",
  },
  warning: {
    50: "#FFFCF0",
    100: "#FEF9C3",
    500: "#F59E0B",
    600: "#D97706",
  },
  error: {
    50: "#FEF2F2",
    100: "#FEE2E2",
    500: "#EF4444",
    600: "#DC2626",
  },
  info: {
    50: "#EFF6FF",
    100: "#DBEAFE",
    500: "#3B82F6",
    600: "#2563EB",
  },
}

export const typography = {
  fontFamily: {
    sans: ["Vazirmatn", "Inter", "system-ui", "sans-serif"],
    display: ["Vazirmatn", "Inter", "system-ui", "sans-serif"],
    mono: ["JetBrains Mono", "monospace"],
  },
  fontSize: {
    xs: ["0.6875rem", { lineHeight: "1rem" }],      // 11px
    sm: ["0.8125rem", { lineHeight: "1.25rem" }],   // 13px
    base: ["0.875rem", { lineHeight: "1.375rem" }], // 14px
    lg: ["0.9375rem", { lineHeight: "1.5rem" }],    // 15px
    xl: ["1rem", { lineHeight: "1.5rem" }],         // 16px
    "2xl": ["1.125rem", { lineHeight: "1.625rem" }], // 18px
    "3xl": ["1.25rem", { lineHeight: "1.75rem" }],  // 20px
    "4xl": ["1.5rem", { lineHeight: "2rem" }],      // 24px
    "5xl": ["1.875rem", { lineHeight: "2.25rem" }], // 30px
    "6xl": ["2.25rem", { lineHeight: "2.5rem" }],   // 36px
  },
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
}

export const spacing = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
}

export const borderRadius = {
  none: "0",
  sm: "0.25rem",
  DEFAULT: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.5rem",
  full: "9999px",
}

export const shadows = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  card: "0 2px 8px -2px rgb(0 0 0 / 0.08), 0 1px 3px -1px rgb(0 0 0 / 0.06)",
  cardHover: "0 8px 24px -4px rgb(0 0 0 / 0.12), 0 4px 12px -2px rgb(0 0 0 / 0.08)",
}

export const transitions = {
  fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
  normal: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
  slow: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
}

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1440px",
}

export const zIndex = {
  dropdown: "100",
  sticky: "200",
  fixed: "300",
  modalBackdrop: "400",
  modal: "500",
  popover: "600",
  tooltip: "700",
  toast: "800",
}

export const designTokens = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  transitions,
  breakpoints,
  zIndex,
}

export type DesignTokens = typeof designTokens
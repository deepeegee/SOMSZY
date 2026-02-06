// src/styles/theme.ts
export const theme = {
  colors: {
    // Brand guide palette
    brandBright: "#65B32E",
    brandMid: "#006B42",
    brandDark: "#005332",
    brandDarkA10: "#005332",
    brandDarkA06: "#005332",

    accentRed: "#DE1915",

    // Secondary palette
    secondaryYellow: "#F9B004",
    secondaryOrange: "#EA5B1A",
    secondaryPink: "#D25097",
    secondaryPurple: "#6C4796",
    secondaryTeal: "#51BBB4",
    secondaryBlue: "#143C89",

    // Useful alpha helpers (uniform accents, not green-heavy)
    blueA06: "rgba(20,60,137,0.06)",
    blueA10: "rgba(20,60,137,0.10)",
    blueA14: "rgba(20,60,137,0.14)",
    purpleA08: "rgba(108,71,150,0.08)",
    purpleA12: "rgba(108,71,150,0.12)",
    redA10: "rgba(222,25,21,0.10)",
    tealA10: "rgba(81,187,180,0.10)",

    // Keep light / whitespace heavy
    bg: "#F3F7F4",
    surface: "#FFFFFF",
    surfaceAlt: "#F7FBF8",

    text: "#102C1D",
    text2: "#FFFFFF",
    muted: "#476455",
    border: "#D8E2DB",
    shadow: "rgba(16, 44, 29, 0.10)",

    // Existing compatibility aliases
    brand600: "#65B32E",
    brand900: "#005332",
    panel: "#FFFFFF",
    panel2: "#F7FBF8",

    // New “uniform accents” you can reference everywhere
    headerUnderline: "#DE1915",     // red underline under section headers
    heroAccentFrom: "#143C89",      // blue
    heroAccentTo: "#DE1915",        // red
  },

  radii: { card: "14px", pill: "999px" },
  shadows: { card: "0 14px 30px rgba(16, 44, 29, 0.10)" },
  layout: { container: "1180px", doc: "980px" },
  typography: { base: "16px", h1: "34px", h2: "22px", h3: "16px" },
} as const;

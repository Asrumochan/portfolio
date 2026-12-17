/**
 * ============================================================
 *  THEME COLOURS — the single source of truth for the whole app
 * ============================================================
 *
 * Change a hex value below and every colour on the site updates:
 *   • all CSS  — applyThemeColors() (called in main.tsx) writes these as
 *                CSS variables: --fg, --accent, --accent-2, --accent-3,
 *                --surface, --bg, --success (+ "-rgb" versions for alpha)
 *   • canvases — the starfield and the holographic globe import them
 *   • browser  — the mobile address-bar colour and the tab favicon
 *
 * Tip: keep `fg` light and `bg` dark so text stays readable.
 */

/** 1. Your palette — paste new hex codes here. */
export const palette = {
  frostedBlue: "#89D2DC",
  slateBlue: "#6564DB",
  brightIndigo: "#232ED1",
  prussianBlue: "#101D42",
  inkBlack: "#0D1317",
  /** Success feedback only (e.g. "message sent") */
  signalGreen: "#3DDC97",
} as const;

/** 2. Which palette colour plays which role in the UI. */
export const colors = {
  /** Body text and headings */
  fg: palette.frostedBlue,
  /** Main highlight: glows, primary buttons, links, labels */
  accent: palette.frostedBlue,
  /** Secondary highlight: numbering, rings, badges, borders */
  accent2: palette.slateBlue,
  /** Deep highlight: nebula glow, gradient ends, filled chips */
  accent3: palette.brightIndigo,
  /** Panels and cards */
  surface: palette.prussianBlue,
  /** Page background */
  bg: palette.inkBlack,
  /** Success states: sent button, success pop-up, confetti */
  success: palette.signalGreen,
};

export type ColorRole = keyof typeof colors;

/* ---------------------------------------------------------------
   Helpers (no need to edit below this line)
   --------------------------------------------------------------- */

/** "#89D2DC" → "137 210 220" (space-separated channels for CSS rgb()). */
export function toRgbChannels(hex: string): string {
  let value = hex.trim().replace(/^#/, "");
  if (value.length === 3) {
    value = value
      .split("")
      .map((character) => character + character)
      .join("");
  }

  const int = Number.parseInt(value.slice(0, 6), 16);
  if (Number.isNaN(int)) {
    return "0 0 0";
  }

  return `${(int >> 16) & 255} ${(int >> 8) & 255} ${int & 255}`;
}

/** Colour with transparency: withAlpha(colors.accent, 0.5) → "rgb(137 210 220 / 0.5)". */
export function withAlpha(hex: string, alpha = 1): string {
  return `rgb(${toRgbChannels(hex)} / ${alpha})`;
}

/* CSS variable name for each role */
const cssVariableNames: Record<ColorRole, string> = {
  fg: "fg",
  accent: "accent",
  accent2: "accent-2",
  accent3: "accent-3",
  surface: "surface",
  bg: "bg",
  success: "success",
};

function faviconSvg(): string {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">',
    `<stop offset="0" stop-color="${colors.accent}"/>`,
    `<stop offset="1" stop-color="${colors.accent2}"/>`,
    "</linearGradient></defs>",
    `<rect width="64" height="64" rx="14" fill="${colors.bg}"/>`,
    `<path d="M32 6 54.5 19v26L32 58 9.5 45V19z" fill="${colors.surface}" stroke="url(#g)" stroke-width="3"/>`,
    '<text x="32" y="39" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="17" fill="url(#g)">AP</text>',
    "</svg>",
  ].join("");
}

/**
 * Publishes the colours to the page: CSS variables on <html>, the browser
 * theme colour and the favicon. Call once before React renders.
 */
export function applyThemeColors(root: HTMLElement = document.documentElement): void {
  for (const role of Object.keys(colors) as ColorRole[]) {
    const name = cssVariableNames[role];
    root.style.setProperty(`--${name}`, colors[role]);
    root.style.setProperty(`--${name}-rgb`, toRgbChannels(colors[role]));
  }

  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", colors.bg);

  const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (favicon) {
    favicon.href = `data:image/svg+xml,${encodeURIComponent(faviconSvg())}`;
  }
}

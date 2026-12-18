/**
 * Brand colours — change these and the whole site (and the emails) follow.
 *
 * - `brand`   Primary blue. Used for buttons, links, highlights and focus rings.
 *             Lighter tints and darker shades are generated from it automatically.
 * - `ink`     Main text colour. Matches the logo's navy.
 * - `surface` Soft off-white used for alternating page sections.
 */
export const theme = {
  brand: "#1D6FE8",
  ink: "#0B0B2B",
  surface: "#F5F8FD",
} as const;

export type Theme = typeof theme;

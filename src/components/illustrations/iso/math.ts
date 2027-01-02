/** True isometric helpers: 30° projection, light from top-left. */

export const ISO_COS = Math.sqrt(3) / 2; // cos(30°)
export const ISO_SIN = 0.5; // sin(30°)

/** Map world (x right, y left-depth, z up) → screen. */
export function iso(x: number, y: number, z: number): { x: number; y: number } {
  return {
    x: (x - y) * ISO_COS,
    y: (x + y) * ISO_SIN - z,
  };
}

export function pts(...coords: Array<[number, number, number]>): string {
  return coords
    .map(([x, y, z]) => {
      const p = iso(x, y, z);
      return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
    })
    .join(" ");
}

/** Three face tones for a brand hue — top (light), left (mid), right (dark). */
export type FaceTones = { top: string; left: string; right: string };

export const palette = {
  paper: "#FAFAF7",
  surface: "#FFFFFF",
  subtle: "#F4F3EF",
  ink: "#1C1F24",
  muted: "#5B6270",
  hairline: "#E6E4DE",
  primary: {
    top: "#4A9A92",
    left: "#0F5C55",
    right: "#0B4A44",
  } satisfies FaceTones,
  primaryTint: {
    top: "#F2F8F7",
    left: "#E3F0EE",
    right: "#C5DDD9",
  } satisfies FaceTones,
  pass: {
    top: "#6BB58A",
    left: "#1F7A4D",
    right: "#17663F",
  } satisfies FaceTones,
  flagged: {
    top: "#D4A85A",
    left: "#B7791F",
    right: "#7A4E0E",
  } satisfies FaceTones,
  blocked: {
    top: "#C86B5C",
    left: "#A23B2A",
    right: "#8E3224",
  } satisfies FaceTones,
  skipped: {
    top: "#B8BBC0",
    left: "#8A8F98",
    right: "#5C616A",
  } satisfies FaceTones,
  wood: {
    top: "#E8D9C4",
    left: "#C4A882",
    right: "#9A7E55",
  } satisfies FaceTones,
  document: {
    top: "#FFFFFF",
    left: "#F4F3EF",
    right: "#E6E4DE",
  } satisfies FaceTones,
} as const;

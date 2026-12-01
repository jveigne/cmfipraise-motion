/**
 * Palette de la vidéo « CMCI France » : la palette de l'app (clés de shephr-app/mobile/theme/colors.ts),
 * calculée depuis les 10 rôles de la configuration du pays exactement comme l'app le fait au démarrage
 * (RG-PAYS-08, contrat 11/11 § 5.2). Les fonctions ci-dessous sont une COPIE de
 * shephr-app/mobile/theme/brandingPalette.ts et de `paletteFor` (shephr-app/mobile/theme/branding.ts) :
 * à garder identiques, sans quoi la vidéo ne montrerait plus les couleurs réelles de l'app.
 *
 * `SHEPHR` = la palette Shephr standard (avant le choix du pays, plan 2), reprise de
 * `src/evenements/theme.ts`. Aucune autre couleur n'est écrite dans les fichiers de cette vidéo,
 * sauf `BLANC_PASTILLE` (la pastille blanche du logo, blanche quel que soit le pays, comme
 * `components/BrandLogo.tsx`).
 */
import { S } from '../evenements/theme';
import type { CouleursPays } from './config';

type Rgb = [number, number, number];
const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
export function parseHex(hex: string): Rgb {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
export function toHex([r, g, b]: Rgb): string {
  return '#' + [r, g, b].map((v) => clamp(v).toString(16).padStart(2, '0')).join('').toUpperCase();
}
/** Mélange linéaire en sRGB : t = 0 → a, t = 1 → b. */
export function mix(a: string, b: string, t: number): string {
  const A = parseHex(a);
  const B = parseHex(b);
  return toHex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
}
export const darken = (c: string, t: number) => mix(c, '#000000', t);
export const lighten = (c: string, t: number) => mix(c, '#FFFFFF', t);
/** « rgba(r,g,b,a) » d'une couleur #RRGGBB (les `rgba` de la palette passent par `aplat`). */
export function alpha(c: string, a: number): string {
  if (c.startsWith('rgba(')) return c.replace(/,\s*[\d.]+\)$/, `,${a})`);
  const [r, g, b] = parseHex(c);
  return `rgba(${r},${g},${b},${a})`;
}
function channel(v: number): number {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
export function luminance(c: string): number {
  const [r, g, b] = parseHex(c);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
export const MIN_CONTRAST = 4.5;
export function ensureReadable(c: string, backgrounds: string[], min = MIN_CONTRAST): string {
  for (let k = 0; k <= 20; k++) {
    const candidate = darken(c, k * 0.05);
    if (backgrounds.every((bg) => contrastRatio(candidate, bg) >= min)) return candidate;
  }
  return darken(c, 1);
}

/** Les clés de `colors` que la vidéo utilise. */
export interface Palette {
  moss: string;
  mossDeep: string;
  mossSoft: string;
  mossTint: string;
  mossTint2: string;
  parchment: string;
  parchmentDeep: string;
  paper: string;
  paper2: string;
  earth: string;
  earthDeep: string;
  onEarth: string;
  clay: string;
  ink: string;
  ink2: string;
  ink3: string;
  hair: string;
  hairStrong: string;
  white: string;
  sage: string;
  /** Encre de base des ombres et voiles (`rgba(42,38,32,…)` de l'app en Shephr ; `texte` pour un pays). */
  ombre: string;
}

/** `paletteFor` de shephr-app/mobile/theme/branding.ts (contrat 11/11 § 5.2). `clay` reste Shephr (RG-PAYS-09). */
export function paletteFor(c: CouleursPays): Palette {
  const lightBgs = [c.fond, c.surface];
  return {
    moss: c.principale,
    mossDeep: darken(c.principale, 0.25),
    mossSoft: ensureReadable(lighten(c.principale, 0.15), lightBgs),
    mossTint: alpha(c.principale, 0.06),
    mossTint2: alpha(c.principale, 0.12),
    parchment: c.fond,
    parchmentDeep: darken(c.surface, 0.08),
    paper: c.surface,
    paper2: c.champ,
    earth: c.accent,
    earthDeep: ensureReadable(darken(c.accent, 0.2), lightBgs),
    onEarth: c.texteSurAccent,
    clay: S.clay,
    ink: c.texte,
    ink2: c.texteDiscret,
    ink3: c.texteDiscret,
    hair: c.bordure,
    hairStrong: darken(c.bordure, 0.15),
    white: c.texteSurPrincipale,
    sage: mix(c.principale, c.texteDiscret, 0.5),
    ombre: c.texte,
  };
}

/** Shephr standard (`colors.ts` sans pays actif). */
export const SHEPHR: Palette = {
  moss: S.moss,
  mossDeep: S.mossDeep,
  mossSoft: S.mossSoft,
  mossTint: S.mossTint,
  mossTint2: S.mossTint2,
  parchment: S.parchment,
  parchmentDeep: S.parchmentDeep,
  paper: S.paper,
  paper2: S.paper2,
  earth: S.earth,
  earthDeep: S.earthDeep,
  onEarth: S.mossDeep,
  clay: S.clay,
  ink: S.ink,
  ink2: S.ink2,
  ink3: S.ink3,
  hair: S.hair,
  hairStrong: S.hairStrong,
  white: S.white,
  sage: S.sauge,
  ombre: S.ink,
};

/** Pastille du logo : blanche quel que soit le pays (`BrandLogo.tsx`). */
export const BLANC_PASTILLE = '#FFFFFF';

/** Une teinte #RRGGBB suivie d'un suffixe d'opacité hexadécimal (`tone + '1A'` de l'app). */
export const teinte = (c: string, suffixe: string) => (c.startsWith('#') ? c + suffixe : c);

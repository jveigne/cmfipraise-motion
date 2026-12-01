import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Telephone } from '../../ui/Telephone';
import { PANNEAUX, type IdPanneau } from '../textes';
import { alpha } from '../palette';
import { P, Theme, useConfig, usePays } from '../theme';
import type { Palette } from '../palette';

/**
 * Mise en page 16:9 (1920 × 1080), gabarit de la vidéo « Guide » : le téléphone à gauche, le panneau
 * de texte à droite (partie, titre, une phrase). L'habillage (fond, panneau) est TOUJOURS aux couleurs
 * du pays (`usePays()`) ; seul l'écran du téléphone peut être en Shephr standard (plan 2).
 */
export const LARGEUR = 1920;
export const HAUTEUR = 1080;

export interface Pose {
  x: number;
  y: number;
  e: number;
}

/** Un téléphone : 1,12 pixel par point. */
export const POSE_SEULE: Pose = { x: 250, y: Math.round((HAUTEUR - (844 * 1.12 + 32)) / 2), e: 1.12 };
export const PANNEAU = { x: 860, largeur: 960 };

/** Point d'écran (points) → point vidéo (pixels). */
export const versVideo = (pose: Pose, x: number, y: number) => ({ x: pose.x + 16 + x * pose.e, y: pose.y + 16 + y * pose.e });

/** Interpolation bornée, adoucie. */
export const doux = (f: number, de: readonly number[], a: readonly number[]) =>
  interpolate(f, [...de], [...a], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });

/** Interpolation bornée, linéaire. */
export const entre = (f: number, de: readonly number[], a: readonly number[]) =>
  interpolate(f, [...de], [...a], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/** Halo qui monte puis redescend entre `a` et `b`. */
export const pulse = (f: number, a: number, b: number) => entre(f, [a, a + 10, b - 10, b], [0, 1, 1, 0]);

/** Fond fixe : le fond du pays, deux halos (couleur principale, accent). */
export const Fond16: React.FC = () => {
  const c = usePays();
  return (
    <AbsoluteFill style={{ background: c.paper2, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          width: 1300,
          height: 1300,
          borderRadius: '50%',
          left: -520,
          top: 260,
          background: `radial-gradient(circle, ${alpha(c.moss, 0.12)}, ${alpha(c.moss, 0)} 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1100,
          height: 1100,
          borderRadius: '50%',
          right: -360,
          top: -420,
          background: `radial-gradient(circle, ${alpha(c.earth, 0.16)}, ${alpha(c.earth, 0)} 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/** `*mot*` → couleur principale ; `{nom}` / `{pays}` → configuration. */
export const Accent: React.FC<{ texte: string }> = ({ texte }) => {
  const c = usePays();
  const config = useConfig();
  const t = texte.replace(/\{nom\}/g, config.nomAffiche).replace(/\{pays\}/g, config.nomPays);
  return (
    <>
      {t.split('*').map((x, i) =>
        i % 2 === 1 ? (
          <span key={i} style={{ color: c.moss }}>
            {x}
          </span>
        ) : (
          <React.Fragment key={i}>{x}</React.Fragment>
        ),
      )}
    </>
  );
};

export const useEntree = (a: number, distance = 30) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - a, fps, config: { damping: 200 }, durationInFrames: 14 });
  return { opacity: p, transform: `translateY(${(1 - p) * distance}px)` };
};

const BlocTexte: React.FC<{ id: IdPanneau; a: number; largeur: number }> = ({ id, a, largeur }) => {
  const c = usePays();
  const p = PANNEAUX[id];
  const e0 = useEntree(a + 4, 16);
  const e1 = useEntree(a + 8);
  const e2 = useEntree(a + 14);
  const brut = p.titre.replace(/\*/g, '');
  const taille = brut.length > 34 ? 62 : brut.length > 22 ? 70 : 80;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ ...e0, fontFamily: P.mono, fontWeight: 500, fontSize: 24, letterSpacing: 2.4, color: c.earthDeep, marginBottom: 34 }}>{p.partie}</div>
      <div style={{ ...e1, fontFamily: P.serif, fontWeight: 600, fontSize: taille, lineHeight: 1.08, letterSpacing: -1.2, color: c.ink }}>
        <Accent texte={p.titre} />
      </div>
      <div style={{ ...e2, marginTop: 30, fontFamily: P.sans, fontSize: 40, lineHeight: 1.34, color: c.ink2, maxWidth: largeur }}>
        <Accent texte={p.texte} />
      </div>
    </div>
  );
};

/**
 * Panneau de texte : une ou plusieurs étapes (`de` = image locale d'apparition). Une étape efface la
 * précédente (fondu de 10 images) puis entre à son tour.
 */
export const Panneau: React.FC<{ etapes: readonly { id: IdPanneau; de: number }[]; x?: number; largeur?: number }> = ({ etapes, x = PANNEAU.x, largeur = PANNEAU.largeur }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: x, top: 0, bottom: 0, width: largeur }}>
      {etapes.map((e, i) => {
        const suivante = etapes[i + 1]?.de;
        if (f < e.de - 1) return null;
        const sortie = suivante != null ? entre(f, [suivante - 10, suivante], [1, 0]) : 1;
        if (sortie <= 0) return null;
        return (
          <div key={e.id} style={{ position: 'absolute', inset: 0, opacity: sortie }}>
            <BlocTexte id={e.id} a={e.de} largeur={largeur} />
          </div>
        );
      })}
    </div>
  );
};

/** Zoom de caméra sur un point d'écran (points), installé en douceur de `de[0]` à `de[1]`. */
export interface Zoom {
  z: number;
  x: number;
  y: number;
  de?: readonly [number, number];
  /** Retour à 1 entre ces deux images (facultatif). */
  fin?: readonly [number, number];
}

/** Un téléphone posé en `pose`, sous un zoom éventuel ; l'écran est dessiné avec `palette` (défaut : pays). */
export const TelPose: React.FC<{ pose?: Pose; zoom?: Zoom; palette?: Palette; children: React.ReactNode }> = ({ pose = POSE_SEULE, zoom, palette, children }) => {
  const f = useCurrentFrame();
  const foyer = zoom ? versVideo(pose, zoom.x, zoom.y) : { x: 0, y: 0 };
  let z = 1;
  if (zoom) {
    const [a, b] = zoom.de ?? [2, 22];
    z = 1 + (zoom.z - 1) * doux(f, [a, b], [0, 1]);
    if (zoom.fin) z = 1 + (z - 1) * doux(f, zoom.fin, [1, 0]);
  }
  return (
    <AbsoluteFill style={z !== 1 ? { transform: `scale(${z})`, transformOrigin: `${foyer.x}px ${foyer.y}px` } : undefined}>
      <Telephone x={pose.x} y={pose.y} echelle={pose.e}>
        <Theme palette={palette}>{children}</Theme>
      </Telephone>
    </AbsoluteFill>
  );
};

/** Le plan type : fond, téléphone, panneau. */
export const Scene: React.FC<{ etapes: readonly { id: IdPanneau; de: number }[]; zoom?: Zoom; children: React.ReactNode }> = ({ etapes, zoom, children }) => (
  <AbsoluteFill>
    <Fond16 />
    <TelPose zoom={zoom}>{children}</TelPose>
    <Panneau etapes={etapes} />
  </AbsoluteFill>
);

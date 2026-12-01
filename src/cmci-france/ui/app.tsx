import React from 'react';
import { Img, staticFile } from 'remotion';
import { Toucher } from '../../ui/Toucher';
import { APP } from '../textes';
import { BLANC_PASTILLE, alpha, teinte } from '../palette';
import { P, R, useBrande, useC, useConfig } from '../theme';

/**
 * Briques de l'app Shephr redessinées d'après shephr-app/mobile/components (ScreenShell, Card,
 * Button, Chip, Label, Field, EventPill, BrandLogo, Wordmark, PoweredBy, ConsentCheck), aux mêmes
 * tailles en points, posées dans le repère de l'écran du `Telephone` (390 × 844 points). Toutes les
 * couleurs viennent de la palette en vigueur (`useC()`) : la même brique s'affiche en Shephr
 * standard ou aux couleurs du pays.
 */

/** Haut de la zone sûre d'un iPhone à Dynamic Island (`insets.top`). */
export const ZONE_SURE = 59;

/** `ScreenShell` : fond `parchment`, marges latérales de 20, `insets.top + paddingTop`. */
export const Ecran: React.FC<{ haut?: number; defilement?: number; children: React.ReactNode }> = ({ haut = ZONE_SURE + 12, defilement = 0, children }) => {
  const c = useC();
  return (
    <div style={{ position: 'absolute', inset: 0, background: c.parchment, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          padding: `${haut}px 20px 120px`,
          transform: `translateY(${defilement}px)`,
          fontFamily: P.sans,
          color: c.ink,
        }}
      >
        {children}
      </div>
      {defilement < 0 ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 64, background: `linear-gradient(to bottom, ${c.parchment} 50px, ${alpha(c.parchment, 0)} 64px)` }} />
      ) : null}
    </div>
  );
};

/** Surtitre JetBrains Mono 11, argile (`kicker`). */
export const Kicker: React.FC<{ children: React.ReactNode; haut?: number }> = ({ children, haut = 10 }) => {
  const c = useC();
  return (
    <div style={{ marginTop: haut, fontFamily: P.mono, fontSize: 11, color: c.clay, letterSpacing: 1.2, textTransform: 'uppercase' }}>{children}</div>
  );
};

export const TitreEcran: React.FC<{ children: React.ReactNode; couleur?: string; haut?: number }> = ({ children, couleur, haut = 4 }) => {
  const c = useC();
  return <div style={{ fontFamily: P.serif, fontSize: 28, color: couleur ?? c.ink, letterSpacing: -0.4, marginTop: haut, lineHeight: 1.2 }}>{children}</div>;
};

export const SousTitre: React.FC<{ children: React.ReactNode; taille?: number }> = ({ children, taille = 13 }) => {
  const c = useC();
  return <div style={{ fontSize: taille, color: c.ink3, marginTop: 4, lineHeight: '19px' }}>{children}</div>;
};

/** `Label` : Inter 12, capitales, espacé, encre 3. */
export const Etiquette: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => {
  const c = useC();
  return (
    <div style={{ fontFamily: P.sans, fontSize: 12, letterSpacing: 0.72, textTransform: 'uppercase', color: c.ink3, fontWeight: 600, ...style }}>
      {children}
    </div>
  );
};

/** `Card` : `paper` (surface du pays), rayon 22, filet léger. */
export const Carte: React.FC<{ children: React.ReactNode; variante?: 'paper' | 'paper2' | 'tinted'; style?: React.CSSProperties }> = ({
  children,
  variante = 'paper',
  style,
}) => {
  const c = useC();
  return (
    <div
      style={{
        background: variante === 'paper2' ? c.paper2 : variante === 'tinted' ? c.mossTint : c.paper,
        borderRadius: R.lg,
        border: `1px solid ${alpha(c.ombre, 0.07)}`,
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

type Variante = 'primary' | 'ghost' | 'soft';

/** `Button` : rayon 18, Inter 16 600 ; primaire = `moss` (couleur principale du pays). */
export const Bouton: React.FC<{
  label: string;
  variante?: Variante;
  hauteur?: number;
  icone?: React.ReactNode;
  iconeDroite?: React.ReactNode;
  inactif?: number;
  taille?: number;
  style?: React.CSSProperties;
}> = ({ label, variante = 'primary', hauteur = 54, icone, iconeDroite, inactif = 0, taille = 16, style }) => {
  const c = useC();
  const p =
    variante === 'primary'
      ? { bg: c.moss, fg: c.white, bord: undefined }
      : variante === 'ghost'
        ? { bg: 'transparent', fg: c.moss, bord: c.hairStrong }
        : { bg: c.parchmentDeep, fg: c.mossDeep, bord: undefined };
  return (
    <div
      style={{
        height: hauteur,
        borderRadius: 18,
        padding: '0 16px',
        background: p.bg,
        border: p.bord ? `1px solid ${p.bord}` : undefined,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        color: p.fg,
        fontFamily: P.sans,
        fontSize: taille,
        fontWeight: 600,
        letterSpacing: -0.1,
        opacity: 1 - 0.6 * inactif,
        ...style,
      }}
    >
      {icone}
      <span style={{ whiteSpace: 'nowrap' }}>{label}</span>
      {iconeDroite}
    </div>
  );
};

/** `Chip` : sélectionnée = `moss` plein. */
export const Puce: React.FC<{ label: string; choisie?: boolean }> = ({ label, choisie }) => {
  const c = useC();
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '8px 14px',
        borderRadius: 999,
        border: `1px solid ${choisie ? c.mossDeep : 'transparent'}`,
        background: choisie ? c.moss : alpha(c.ombre, 0.045),
        color: choisie ? c.white : c.ink2,
        fontSize: 13,
        fontWeight: 500,
        lineHeight: '16px',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  );
};

/** `EventPill` : pastille teintée (`tone + '16'`, bord `tone + '3A'`). */
export const PastilleEvt: React.FC<{ ton: string; icone: React.ReactNode; texte: string }> = ({ ton, icone, texte }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: '3px 8px',
      borderRadius: 99,
      border: `1px solid ${teinte(ton, '3A')}`,
      background: teinte(ton, '16'),
      color: ton,
      fontFamily: P.sans,
      fontSize: 10.5,
      fontWeight: 600,
      lineHeight: '14px',
      whiteSpace: 'nowrap',
    }}
  >
    {icone}
    {texte}
  </div>
);

/** `Field` : fond `paper2` (champ du pays), rayon 14. */
export const Champ: React.FC<{ valeur?: string; indication?: string; hauteur?: number; icone?: React.ReactNode }> = ({ valeur, indication, hauteur, icone }) => {
  const c = useC();
  return (
    <div
      style={{
        background: c.paper2,
        border: `1px solid ${c.hair}`,
        borderRadius: 14,
        padding: '13px 14px',
        fontSize: 15,
        lineHeight: '20px',
        minHeight: hauteur,
        boxSizing: 'border-box',
        color: valeur ? c.ink : c.ink3,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      {icone}
      {valeur || indication}
    </div>
  );
};

/** `BrandLogo` : logo intégré du pays sur une PASTILLE BLANCHE RONDE (logo CMCI à fond blanc, spec § 4.6). */
export const LogoPays: React.FC<{ taille: number; ombre?: boolean }> = ({ taille, ombre }) => {
  const c = useC();
  const config = useConfig();
  const interieur = Math.round(taille * 0.86);
  return (
    <div
      style={{
        width: taille,
        height: taille,
        borderRadius: taille / 2,
        background: BLANC_PASTILLE,
        border: `1px solid ${c.hair}`,
        boxShadow: ombre ? `0 ${taille * 0.12}px ${taille * 0.35}px ${alpha(c.ombre, 0.16)}` : undefined,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <Img src={staticFile(config.logo)} style={{ width: interieur, height: interieur, borderRadius: interieur / 2, objectFit: 'contain' }} />
    </div>
  );
};

/** `Wordmark` : pays actif → logo + `displayName` ; Shephr standard → « shephr » + point terre. */
export const Marque: React.FC<{ taille?: number; couleur?: string }> = ({ taille = 40, couleur }) => {
  const c = useC();
  const config = useConfig();
  const brande = useBrande();
  if (brande) {
    const fs = Math.max(16, Math.round(taille * 0.62));
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(taille * 0.25) }}>
        <LogoPays taille={Math.round(taille * 1.2)} />
        <div style={{ fontFamily: P.serif, fontSize: fs, color: couleur ?? c.mossDeep, letterSpacing: -fs * 0.02, fontWeight: 500, whiteSpace: 'nowrap' }}>
          {config.nomAffiche}
        </div>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
      <div style={{ fontFamily: P.serif, fontSize: taille, color: couleur ?? c.mossDeep, letterSpacing: -taille * 0.025, fontWeight: 500, lineHeight: 1 }}>shephr</div>
      <div style={{ width: taille * 0.18, height: taille * 0.18, borderRadius: taille * 0.09, background: c.earth, marginLeft: taille * 0.12, marginBottom: taille * 0.12 }} />
    </div>
  );
};

/** `PoweredBy` : « propulsé par Shephr », seulement pour un pays actif. */
export const PropulsePar: React.FC<{ haut?: number }> = ({ haut = 22 }) => {
  const c = useC();
  if (!useBrande()) return null;
  return (
    <div style={{ textAlign: 'center', marginTop: haut, fontFamily: P.mono, fontSize: 10.5, color: c.ink3, letterSpacing: 1.2, textTransform: 'uppercase' }}>
      {APP.branding.poweredBy}
    </div>
  );
};

/** Barre d'onglets flottante (`(tabs)/_layout.tsx`) : actif `moss`, inactifs `ink3`, fond `paper` à 96 %. */
export const BarreOnglets: React.FC<{ onglets: { label: string; Icone: React.ComponentType<{ size?: number; color?: string }> }[]; actif: number }> = ({ onglets, actif }) => {
  const c = useC();
  return (
    <div
      style={{
        position: 'absolute',
        left: 14,
        right: 14,
        bottom: 14,
        height: 94,
        borderRadius: 24,
        border: `1px solid ${alpha(c.ombre, 0.08)}`,
        background: c.paper.startsWith('#') ? alpha(c.paper, 0.96) : c.paper,
        boxShadow: `0 8px 24px ${alpha(c.ombre, 0.08)}`,
        display: 'flex',
        padding: '8px 0 38px',
        boxSizing: 'border-box',
      }}
    >
      {onglets.map(({ label, Icone }, i) => {
        const couleur = i === actif ? c.moss : c.ink3;
        return (
          <div key={label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <Icone size={24} color={couleur} />
            <div style={{ fontFamily: P.sans, fontSize: 11, fontWeight: 600, color: couleur }}>{label}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Centre de l'onglet `i` sur `n` (appui du doigt). */
export const centreOnglet = (i: number, n: number) => ({ x: 14 + ((390 - 28) / n) * (i + 0.5), y: 844 - 14 - 94 + 8 + 18 });

/** Case de consentement (`ConsentCheck`) : jamais pré-cochée. */
export const CaseAccord: React.FC<{ cochee: boolean; label: string }> = ({ cochee, label }) => {
  const c = useC();
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '6px 0' }}>
      <div
        style={{
          width: 20,
          height: 20,
          marginTop: 1,
          borderRadius: 5,
          boxSizing: 'border-box',
          border: cochee ? 'none' : `2px solid ${c.ink3}`,
          background: cochee ? c.moss : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {cochee ? (
          <svg width={14} height={14} viewBox="0 0 14 14">
            <path d="M2.5 7.4 L5.6 10.3 L11.5 3.8" stroke={c.white} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </div>
      <div style={{ flex: 1, fontSize: 13.5, color: c.ink2, lineHeight: '20px' }}>{label}</div>
    </div>
  );
};

/** Halo d'annotation (vidéo) autour d'un élément, dans la couleur d'accent du pays. */
export const Halo: React.FC<{ intensite: number; rayon?: number; marge?: number; children: React.ReactNode }> = ({ intensite, rayon = 16, marge = 4, children }) => {
  const c = useC();
  return (
    <div style={{ position: 'relative' }}>
      {children}
      {intensite > 0.001 ? (
        <div
          style={{
            position: 'absolute',
            inset: -marge,
            borderRadius: rayon + marge,
            border: `2.5px solid ${alpha(c.earth.startsWith('#') ? c.earth : c.moss, 0.9 * intensite)}`,
            boxShadow: `0 0 0 6px ${alpha(c.earth.startsWith('#') ? c.earth : c.moss, 0.2 * intensite)}`,
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </div>
  );
};

/** Appui du doigt dans le repère de l'écran, onde dans la couleur principale. */
export const Appui: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => {
  const c = useC();
  return <Toucher x={x} y={y} a={a} couleurOnde={alpha(c.moss, 0.65)} />;
};

/** Ligne libellé / valeur de la carte de détail (`Row` de events/[id].tsx). */
export const LigneDetail: React.FC<{ label: string; valeur: string; derniere?: boolean }> = ({ label, valeur, derniere }) => {
  const c = useC();
  return (
    <div style={{ padding: '10px 0', borderBottom: derniere ? undefined : `1px solid ${c.hair}` }}>
      <div style={{ fontSize: 11.5, color: c.ink3, lineHeight: '15px' }}>{label}</div>
      <div style={{ marginTop: 2, fontSize: 14, color: c.ink, lineHeight: '20px' }}>{valeur}</div>
    </div>
  );
};

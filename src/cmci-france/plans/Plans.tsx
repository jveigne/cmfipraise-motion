import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { APP, CARTONS } from '../textes';
import { CLAIRE, INSCRITS } from '../donnees';
import { BLANC_PASTILLE, SHEPHR, alpha } from '../palette';
import { P, Theme, useConfig, usePays } from '../theme';
import { Appui, LogoPays, centreOnglet } from '../ui/app';
import { Fond16, Panneau, Scene, TelPose, doux, entre, pulse, useEntree } from '../ui/Mise';
import { EcranAccueil, EcranConnexion, EcranPays, PAYS_GEO } from '../ecrans/Debut';
import { DETAIL_GEO, EcranDetail, EcranInscrits, EcranOuverts, INSCRITS_GEO, OUVERTS_GEO } from '../ecrans/Evenements';
import { EcranConversation, EcranFiche, EcranPersonnes, FICHE_GEO, PERSONNES_GEO } from '../ecrans/Suivi';
import { EcranAssemblee, EcranDocuments, EcranEtude, EcranVille } from '../ecrans/Reste';

/**
 * Les 9 plans de la vidéo « CMCI France » (spec § 10, déroulé en 7 temps + ouverture et fin).
 * Chaque plan exporte sa durée (images à 30 i/s) ; `Video.tsx` les enchaîne.
 */

/** Transition « pousser » d'iOS dans l'écran du téléphone : l'écran suivant entre par la droite à `a`. */
const Pousse: React.FC<{ a: number; avant: React.ReactNode; apres: React.ReactNode; duree?: number }> = ({ a, avant, apres, duree = 14 }) => {
  const f = useCurrentFrame();
  const c = usePays();
  const p = interpolate(f, [a, a + duree], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  return (
    <>
      {p < 1 ? <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-120 * p}px)` }}>{avant}</div> : null}
      {p > 0 ? <div style={{ position: 'absolute', inset: 0, transform: `translateX(${390 * (1 - p)}px)`, boxShadow: `-8px 0 24px ${alpha(c.ombre, 0.12 * (1 - p))}` }}>{apres}</div> : null}
    </>
  );
};

const glisse = (f: number, fps: number, a: number, d = 40) => {
  const p = spring({ frame: f - a, fps, config: { damping: 200 } });
  return { opacity: p, transform: `translateY(${(1 - p) * d}px)` };
};

// ───────────────────────── P1 — Ouverture ─────────────────────────

export const DUREE_P1 = 150;

export const P1Ouverture: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = usePays();
  const config = useConfig();
  const sortie = doux(f, [136, 150], [0, 1]);
  return (
    <AbsoluteFill style={{ opacity: 1 - sortie }}>
      <Fond16 />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 30 }}>
        <div style={{ transform: `scale(${spring({ frame: f - 2, fps, config: { damping: 14 } })})` }}>
          <LogoPays taille={230} ombre />
        </div>
        <div style={{ marginTop: 44, fontFamily: P.serif, fontWeight: 600, fontSize: 120, letterSpacing: -3, color: c.moss, lineHeight: 1, ...glisse(f, fps, 14) }}>
          {config.nomAffiche}
        </div>
        <div style={{ marginTop: 36, width: 120, height: 5, borderRadius: 3, background: c.earth, ...glisse(f, fps, 28) }} />
        <div style={{ marginTop: 36, fontFamily: P.mono, fontSize: 24, letterSpacing: 3, color: c.earthDeep, ...glisse(f, fps, 36) }}>{CARTONS.ouverture.surtitre}</div>
        <div style={{ marginTop: 18, textAlign: 'center', fontFamily: P.serif, fontSize: 60, lineHeight: 1.2, color: c.ink }}>
          <div style={glisse(f, fps, 44)}>{CARTONS.ouverture.titre[0]}</div>
          <div style={{ ...glisse(f, fps, 54), fontStyle: 'italic', color: c.ink2 }}>{CARTONS.ouverture.titre[1]}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────────────── P2 — Le pays, la bascule ─────────────────────────

export const DUREE_P2 = 330;
const P2_FRANCE = 60;
const P2_CONTINUER = 120;
const P2_BASCULE = [128, 168] as const;

export const P2Pays: React.FC = () => {
  const f = useCurrentFrame();
  const rayon = doux(f, P2_BASCULE, [0, 1000]);
  return (
    <AbsoluteFill>
      <Fond16 />
      <TelPose zoom={{ z: 1.18, x: 150, y: 140, de: [200, 235] }}>
        {/* Avant : Shephr standard (`colors.ts` sans pays). */}
        <Theme palette={SHEPHR}>
          <EcranPays choix={f >= P2_FRANCE + 2} />
          <Appui x={120} y={PAYS_GEO.ligneFrance} a={P2_FRANCE} />
          <Appui x={195} y={PAYS_GEO.continuer} a={P2_CONTINUER} />
        </Theme>
        {/* L'app se recharge aux couleurs du pays : connexion, logo et nom de l'église. */}
        {rayon > 0 ? (
          <div style={{ position: 'absolute', inset: 0, clipPath: `circle(${rayon}px at 195px ${PAYS_GEO.continuer}px)` }}>
            <EcranConnexion />
          </div>
        ) : null}
      </TelPose>
      <Panneau
        etapes={[
          { id: 'paysChoix', de: 0 },
          { id: 'paysBascule', de: 150 },
        ]}
      />
    </AbsoluteFill>
  );
};

// ───────────────────────── P3 — L'accueil ─────────────────────────

export const DUREE_P3 = 300;

export const P3Accueil: React.FC = () => {
  const f = useCurrentFrame();
  // Le bas de l'accueil (« propulsé par Shephr ») est visible sans défiler : un halo le désigne.
  return (
    <Scene etapes={[{ id: 'accueil', de: 0 }]} zoom={{ z: 1.22, x: 195, y: 250, de: [30, 70], fin: [190, 225] }}>
      <EcranAccueil haloPropulse={pulse(f, 225, 290)} />
    </Scene>
  );
};

// ───────────────────────── P4 — Ouvert à tous, « Je participe » ─────────────────────────

export const DUREE_P4 = 390;
const P4_OUVRIR = 100;
const P4_CASE = 205;
const P4_BOUTON = 265;

export const P4Ouvert: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene
      etapes={[
        { id: 'ouvert', de: 0 },
        { id: 'participe', de: 175 },
      ]}
    >
      <Pousse
        a={P4_OUVRIR + 6}
        avant={
          <>
            <EcranOuverts ville={CLAIRE.ville} halo={pulse(f, 30, P4_OUVRIR)} />
            <Appui x={195} y={OUVERTS_GEO.premiere} a={P4_OUVRIR} />
            <Appui {...centreOnglet(1, 3)} a={8} />
          </>
        }
        apres={
          <>
            <EcranDetail vue="membre" accord={f >= P4_CASE + 2} inscrit={f >= P4_BOUTON + 6} haloBouton={pulse(f, P4_CASE + 10, P4_BOUTON)} />
            <Appui x={DETAIL_GEO.caseAccord.x} y={DETAIL_GEO.caseAccord.y} a={P4_CASE} />
            <Appui x={195} y={DETAIL_GEO.bouton} a={P4_BOUTON} />
          </>
        }
      />
    </Scene>
  );
};

// ───────────────────────── P5 — L'organisateur : inscrits et pointage ─────────────────────────

export const DUREE_P5 = 390;
const P5_OUVRIR = 90;
/** Pointage : (inscrit, image) — venu, pas venu, venu. */
const P5_POINTAGES = [
  [0, 185],
  [1, 220],
  [2, 255],
] as const;

export const P5Organisateur: React.FC = () => {
  const f = useCurrentFrame();
  const marques = INSCRITS.map((ins, k) => {
    const p = P5_POINTAGES.find(([i]) => i === k);
    return p && f >= p[1] + 2 ? ins.pointage : undefined;
  });
  const defil = doux(f, [140, 165], [0, -40]);
  return (
    <Scene
      etapes={[
        { id: 'inscrits', de: 0 },
        { id: 'pointage', de: 160 },
      ]}
    >
      <Pousse
        a={P5_OUVRIR + 6}
        avant={
          <>
            <EcranDetail vue="organisateur" haloInscrits={pulse(f, 20, P5_OUVRIR)} />
            <Appui x={195} y={DETAIL_GEO.inscrits} a={P5_OUVRIR} />
          </>
        }
        apres={
          <>
            <EcranInscrits marques={marques} defilement={defil} />
            {P5_POINTAGES.map(([k, a]) => {
              const bouton = INSCRITS[k].pointage ? INSCRITS_GEO.venu : INSCRITS_GEO.pasVenu;
              return <Appui key={k} x={bouton.x} y={INSCRITS_GEO.premiere + k * INSCRITS_GEO.hauteur + bouton.dy + defil} a={a} />;
            })}
          </>
        }
      />
    </Scene>
  );
};

// ───────────────────────── P6 — Personnes à suivre, relance WhatsApp ─────────────────────────

export const DUREE_P6 = 405;
const P6_FILTRE = 50;
const P6_FICHE = 140;
const P6_WHATSAPP = 230;
const P6_CONVERSATION = 240;
const P6_SAISIE = [262, 345] as const;
const P6_ENVOI = 352;

export const P6Suivi: React.FC = () => {
  const f = useCurrentFrame();
  const montee = doux(f, [P6_CONVERSATION, P6_CONVERSATION + 16], [844, 0]);
  return (
    <Scene
      etapes={[
        { id: 'suivre', de: 0 },
        { id: 'relance', de: 175 },
      ]}
    >
      <Pousse
        a={P6_FICHE + 6}
        avant={
          <>
            <EcranPersonnes nonVenus={f >= P6_FILTRE + 2} halo={pulse(f, 80, P6_FICHE)} />
            <Appui x={PERSONNES_GEO.filtreNonVenus.x} y={PERSONNES_GEO.filtreNonVenus.y} a={P6_FILTRE} />
            <Appui x={195} y={PERSONNES_GEO.premiere} a={P6_FICHE} />
          </>
        }
        apres={
          <>
            <EcranFiche haloWhatsapp={pulse(f, 175, P6_WHATSAPP)} />
            <Appui x={FICHE_GEO.whatsapp.x} y={FICHE_GEO.whatsapp.y} a={P6_WHATSAPP} />
          </>
        }
      />
      {montee < 844 ? (
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${montee}px)` }}>
          <EcranConversation saisie={entre(f, P6_SAISIE, [0, 1])} envoye={f >= P6_ENVOI} />
          <Appui x={356} y={788} a={P6_ENVOI - 2} />
        </div>
      ) : null}
    </Scene>
  );
};

// ───────────────────────── P7 — Toute l'app aux couleurs du pays ─────────────────────────

export const DUREE_P7 = 300;

const POSES_TROIS = [0, 1, 2].map((i) => ({ x: 60 + i * 380, y: Math.round((1080 - (844 * 0.82 + 32)) / 2), e: 0.82 }));

export const P7Reste: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ecrans = [<EcranAssemblee key="a" />, <EcranEtude key="e" />, <EcranDocuments key="d" />];
  return (
    <AbsoluteFill>
      <Fond16 />
      {ecrans.map((e, i) => {
        const p = spring({ frame: f - 4 - i * 12, fps, config: { damping: 200 } });
        return (
          <AbsoluteFill key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 80}px)` }}>
            <TelPose pose={POSES_TROIS[i]}>{e}</TelPose>
          </AbsoluteFill>
        );
      })}
      <Panneau etapes={[{ id: 'reste', de: 30 }]} x={1240} largeur={620} />
    </AbsoluteFill>
  );
};

// ───────────────────────── P8 — L'offre Josué ─────────────────────────

export const DUREE_P8 = 300;
const P8_OUVERT = 150;

export const P8Josue: React.FC = () => {
  const f = useCurrentFrame();
  const ouvert = entre(f, [P8_OUVERT, P8_OUVERT + 14], [0, 1]);
  return (
    <Scene
      etapes={[
        { id: 'josueVerrou', de: 0 },
        { id: 'josueOuvert', de: P8_OUVERT - 10 },
      ]}
    >
      <EcranVille ouvert={false} haloOffre={pulse(f, 55, P8_OUVERT - 10)} />
      {ouvert > 0 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: ouvert }}>
          <EcranVille ouvert />
        </div>
      ) : null}
    </Scene>
  );
};

// ───────────────────────── P9 — Fin ─────────────────────────

export const DUREE_P9 = 180;

export const P9Fin: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = usePays();
  const config = useConfig();
  const e = useEntree(70, 20);
  return (
    <AbsoluteFill>
      <Fond16 />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 40 }}>
        <div style={{ transform: `scale(${spring({ frame: f - 2, fps, config: { damping: 14 } })})` }}>
          <LogoPays taille={200} ombre />
        </div>
        <div style={{ marginTop: 40, fontFamily: P.serif, fontWeight: 600, fontSize: 104, letterSpacing: -2.5, color: c.moss, lineHeight: 1, ...glisse(f, fps, 12) }}>
          {config.nomAffiche}
        </div>
        <div style={{ marginTop: 30, fontFamily: P.serif, fontStyle: 'italic', fontSize: 52, color: c.ink2, ...glisse(f, fps, 24) }}>{config.accueil.fr.titre}</div>
        <div style={{ marginTop: 40, fontFamily: P.sans, fontSize: 32, color: c.ink3, ...glisse(f, fps, 40) }}>{CARTONS.fin.disponible}</div>
        <div style={{ marginTop: 64, display: 'flex', alignItems: 'center', gap: 18, ...e }}>
          <div style={{ width: 56, height: 56, borderRadius: 13, background: BLANC_PASTILLE, boxShadow: `0 8px 22px ${alpha(c.ombre, 0.14)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <Img src={staticFile('shephr/logo.png')} style={{ width: 60, height: 60 }} />
          </div>
          <div style={{ fontFamily: P.mono, fontSize: 26, letterSpacing: 3, color: c.ink3, textTransform: 'uppercase' }}>{APP.branding.poweredBy}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

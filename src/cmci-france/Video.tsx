import React from 'react';
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { CONFIG_CMCI_FRANCE, type PropsCmciFrance } from './config';
import { Theme } from './theme';
import { Fond16 } from './ui/Mise';
import {
  DUREE_P1,
  DUREE_P2,
  DUREE_P3,
  DUREE_P4,
  DUREE_P5,
  DUREE_P6,
  DUREE_P7,
  DUREE_P8,
  DUREE_P9,
  P1Ouverture,
  P2Pays,
  P3Accueil,
  P4Ouvert,
  P5Organisateur,
  P6Suivi,
  P7Reste,
  P8Josue,
  P9Fin,
} from './plans/Plans';

/**
 * Vidéo « CMCI France » (Shephr) — D-PAYS-15 (JP 11/11), spec 11/11 `01_Spec_Configuration_Pays.md`
 * § 10 : présentation de la version CMCI France au pasteur. 16:9 (1920 × 1080, 30 i/s), français,
 * SANS AUCUN PRIX, sans voix off. Gabarit de « Guide » : téléphone à gauche, panneau de texte à droite.
 *
 * Prop `config` : la configuration du pays (spec § 4.6, `config.ts`). Toutes les couleurs de la
 * vidéo en sont calculées (`palette.ts`, dérivation de l'app) ; le nom affiché, le texte d'accueil,
 * le lien du site et le logo (CMCI provisoire, `public/cmci-france/`) aussi. Aucune couleur en dur
 * dans les plans.
 *
 * Déroulé (§ 10) : ouverture ; 1) choix « France » → l'app se recharge aux couleurs du pays ;
 * 2) l'accueil (logo, mot d'accueil, « propulsé par Shephr ») ; 3) une soirée de Paris ouverte à tous,
 * « Je participe » ; 4) l'organisateur : inscrits et pointage ; 5) « Personnes à suivre », relance
 * WhatsApp ; 6) le reste de l'app aux couleurs du pays ; 7) l'offre Josué du dirigeant national
 * (verrou neutre, sans prix) ; fin. Écrans reconstitués d'après le code de shephr-app/mobile (lot
 * conf-pays), données fictives (`donnees.ts`).
 *
 * Musique : « Dieu fait toutes choses nouvelles » (comme « Journal », « Caleb »…), départ à 4,5 s du
 * fichier, fondu d'entrée de 12 images et de sortie de 2,5 s. Chaque plan s'enchaîne au suivant par un
 * fondu de 10 images (le suivant, opaque, apparaît par-dessus le précédent figé sur sa dernière image).
 */
const PISTE_AUDIO = 'audio/dieu-fait-toutes-choses-nouvelles.mp3';
const DEPART_AUDIO = Math.round(4.5 * 30);
const VOLUME_AUDIO = 0.9;
const FONDU_ENTREE = 12;
const FONDU_FINAL = 75;
const FONDU_PLANS = 10;

const PLANS: { id: string; C: React.FC; duree: number }[] = [
  { id: 'P1-ouverture', C: P1Ouverture, duree: DUREE_P1 },
  { id: 'P2-pays', C: P2Pays, duree: DUREE_P2 },
  { id: 'P3-accueil', C: P3Accueil, duree: DUREE_P3 },
  { id: 'P4-ouvert', C: P4Ouvert, duree: DUREE_P4 },
  { id: 'P5-organisateur', C: P5Organisateur, duree: DUREE_P5 },
  { id: 'P6-suivi', C: P6Suivi, duree: DUREE_P6 },
  { id: 'P7-reste', C: P7Reste, duree: DUREE_P7 },
  { id: 'P8-josue', C: P8Josue, duree: DUREE_P8 },
  { id: 'P9-fin', C: P9Fin, duree: DUREE_P9 },
];

const DEBUTS = PLANS.reduce<number[]>((acc, _p, i) => [...acc, i === 0 ? 0 : acc[i - 1] + PLANS[i - 1].duree], []);

/** Durée totale : 2 745 images = 91,5 s avec le découpage actuel. */
export const DUREE_CMCI_FRANCE = DEBUTS[DEBUTS.length - 1] + PLANS[PLANS.length - 1].duree;
if (DUREE_CMCI_FRANCE < 80 * 30 || DUREE_CMCI_FRANCE > 100 * 30) {
  throw new Error(`Vidéo « CMCI France » : ${DUREE_CMCI_FRANCE} images, hors des ≈ 90 s de la spec.`);
}

const Plan: React.FC<{ index: number }> = ({ index }) => {
  const f = useCurrentFrame();
  const { C, duree } = PLANS[index];
  const opacite = index === 0 ? 1 : interpolate(f, [0, FONDU_PLANS], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ opacity: opacite }}>
      <Freeze frame={duree - 1} active={(x) => x >= duree}>
        <C />
      </Freeze>
    </AbsoluteFill>
  );
};

export const VideoCmciFrance: React.FC<PropsCmciFrance> = ({ config = CONFIG_CMCI_FRANCE }) => (
  <Theme config={config}>
    <AbsoluteFill>
      <Fond16 />
      <Audio
        src={staticFile(PISTE_AUDIO)}
        trimBefore={DEPART_AUDIO}
        volume={(f) =>
          interpolate(f, [0, FONDU_ENTREE, DUREE_CMCI_FRANCE - FONDU_FINAL, DUREE_CMCI_FRANCE - 1], [0, VOLUME_AUDIO, VOLUME_AUDIO, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />
      {PLANS.map((p, i) => (
        <Sequence key={p.id} from={DEBUTS[i]} durationInFrames={p.duree + (i < PLANS.length - 1 ? FONDU_PLANS : 0)} name={p.id}>
          <Plan index={i} />
        </Sequence>
      ))}
    </AbsoluteFill>
  </Theme>
);

export { CONFIG_CMCI_FRANCE };

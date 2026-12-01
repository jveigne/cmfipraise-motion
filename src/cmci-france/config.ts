/**
 * Configuration du pays montrée par la vidéo « CMCI France » — D-PAYS-15 (JP 11/11), spec
 * cmfipraise-backend/docs/shephr/11_11_2026/01_Spec_Configuration_Pays.md § 4.6 et § 10.
 *
 * La composition reçoit cette configuration en prop (`config`) : TOUTES les couleurs de la vidéo en
 * sont calculées (`palette.ts`, même dérivation que l'app). Une autre configuration de pays donnerait
 * la même vidéo à d'autres couleurs, sans toucher au code des plans.
 *
 * Forme : celle de la spec § 4.6 (clés françaises), soit le contenu de
 * `CountryBranding` (contrat 11/11 § 4.1) côté app.
 */
export type RoleCouleur =
  | 'principale'
  | 'texteSurPrincipale'
  | 'accent'
  | 'texteSurAccent'
  | 'fond'
  | 'surface'
  | 'champ'
  | 'texte'
  | 'texteDiscret'
  | 'bordure';

export type CouleursPays = Record<RoleCouleur, string>;

export interface ConfigPays {
  pays: string;
  nomAffiche: string;
  nomCourt: string;
  couleurs: CouleursPays;
  accueil: { fr: { titre: string; texte: string } };
  lienSite: string | null;
  /** Fichier du logo intégré, dans `public/` (D-PAYS-03). */
  logo: string;
  /** Nom du pays tel que l'écran « Pays » le liste (`GET /api/public/countries` › `name`). */
  nomPays: string;
}

/** CMCI France, spec § 4.6 — logo CMCI provisoire (JPEG à fond blanc, posé sur une pastille ronde). */
export const CONFIG_CMCI_FRANCE: ConfigPays = {
  pays: 'FR',
  nomAffiche: 'CMCI France',
  nomCourt: 'CMCI France',
  couleurs: {
    principale: '#1565C0',
    texteSurPrincipale: '#FFFFFF',
    accent: '#FFA700',
    texteSurAccent: '#1A1A2E',
    fond: '#FFFFFF',
    surface: '#ECECEC',
    champ: '#F5F5F5',
    texte: '#202020',
    texteDiscret: '#5A5A5A',
    bordure: '#E0E0E0',
  },
  accueil: {
    fr: {
      titre: 'Jésus-Christ, notre modèle en toutes choses',
      texte:
        "Nous sommes un mouvement d'amoureux de Dieu, nous avons décidé de faire du Seigneur Jésus notre chemin, vérité et vie.",
    },
  },
  lienSite: 'https://www.cmciparis.fr',
  logo: 'cmci-france/logo-cmci-provisoire.jpg',
  nomPays: 'France',
};

export type PropsCmciFrance = { config: ConfigPays };

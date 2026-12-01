/**
 * Données FICTIVES de la vidéo « CMCI France » (spec § 10 : aucun vrai nom de membre). Les numéros
 * de téléphone sont dans la plage réservée aux fictions (06 00 00 00 xx), les adresses en
 * « exemple.fr ». Dates au format de l'app (`fmtIsoDay` : « 22 novembre 2026 »).
 */

/** Claire : inscrite, « Je n'ai pas d'assemblée », ville Paris (RG-PAYS-20). */
export const CLAIRE = { prenom: 'Claire', nom: 'Claire Moreau', initiales: 'CM', ville: 'Paris', email: 'claire.moreau@exemple.fr' };
/** Daniel : dirigeant de la ville de Paris, organisateur (le même que « Journal » et « Caleb »). */
export const DANIEL = { prenom: 'Daniel', nom: 'Daniel Mercier', initiales: 'DM' };
/** Le dirigeant national (DIRIGEANT_COORDINATEUR). */
export const ETIENNE = { prenom: 'Étienne', nom: 'Étienne Roussel', initiales: 'ÉR' };

export interface EvtOuvert {
  type: string;
  titre: string;
  date: string;
  noeud: string;
  lieu: string;
}

/** Évènements ouverts à tous de Paris et de la France (`GET /events/open`). */
export const EVENEMENTS: EvtOuvert[] = [
  { type: 'Réunion publique', titre: 'Soirée de louange à Paris', date: '22 novembre 2026', noeud: 'Paris', lieu: 'Salle des Lilas, Paris 20e' },
  { type: "Culte d'évangélisation", titre: 'Culte de la ville', date: '30 novembre 2026', noeud: 'Paris', lieu: 'Paris 11e' },
  { type: 'Convention', titre: 'Convention nationale', date: '5 décembre 2026 → 7 décembre 2026', noeud: 'France', lieu: 'Lyon' },
];

export interface Inscrit {
  nom: string;
  assemblee: string | null;
  inscritLe: string;
  tel: string;
  email: string;
  /** Pointage animé au plan 5 : venu, pas venu, ou laissé non pointé. */
  pointage: boolean | null;
}

export const INSCRITS: Inscrit[] = [
  { nom: CLAIRE.nom, assemblee: null, inscritLe: '12 novembre 2026', tel: '+33 6 00 00 00 11', email: CLAIRE.email, pointage: true },
  { nom: 'Julien Barbier', assemblee: null, inscritLe: '13 novembre 2026', tel: '+33 6 00 00 00 12', email: 'julien.b@exemple.fr', pointage: false },
  { nom: 'Inès Lambert', assemblee: 'Paris Est', inscritLe: '14 novembre 2026', tel: '+33 6 00 00 00 13', email: 'ines.l@exemple.fr', pointage: true },
  { nom: 'Thomas Girard', assemblee: null, inscritLe: '15 novembre 2026', tel: '+33 6 00 00 00 14', email: 'thomas.g@exemple.fr', pointage: null },
];
/** Compteurs de l'organisateur : 12 inscrits au total (8 hors champ, non pointés). */
export const NB_INSCRITS = 12;

export interface Personne {
  nom: string;
  statut: 'A_CONTACTER' | 'CONTACTEE';
  ville: string;
  inscriptions: number;
  venues: number;
  absences: number;
  /** Ligne visible seulement sans le filtre « Inscrits non venus ». */
  sansAbsence?: boolean;
}

export const PERSONNES: Personne[] = [
  { nom: 'Julien Barbier', statut: 'A_CONTACTER', ville: 'Paris', inscriptions: 2, venues: 0, absences: 2 },
  { nom: 'Thomas Girard', statut: 'CONTACTEE', ville: 'Paris', inscriptions: 4, venues: 2, absences: 2 },
  { nom: CLAIRE.nom, statut: 'A_CONTACTER', ville: 'Paris', inscriptions: 2, venues: 2, absences: 0, sansAbsence: true },
  { nom: 'Nadia Perrin', statut: 'A_CONTACTER', ville: 'Créteil', inscriptions: 3, venues: 0, absences: 3 },
];

export const FICHE = {
  nom: 'Julien Barbier',
  tel: '+33 6 00 00 00 12',
  email: 'julien.b@exemple.fr',
  accord: '13 novembre 2026',
  message: [
    'Bonjour Julien, c’est Daniel, de l’église.',
    'Vous n’avez pas pu venir samedi : tout va bien ? La convention nationale a lieu à Lyon début décembre, vous y serez le bienvenu.',
  ],
};

/** Vie d'assemblée de Paris Est (plan 6). */
export const REUNIONS = [
  { date: '16 novembre 2026', presents: 14, pain: true },
  { date: '9 novembre 2026', presents: 12, pain: false },
  { date: '2 novembre 2026', presents: 15, pain: true },
];

export const LECONS = [
  { titre: 'Leçon 4 — La croix', etat: 'faite' as const },
  { titre: 'Leçon 5 — La foi', etat: 'en cours' as const },
  { titre: 'Leçon 6 — La prière', etat: 'à faire' as const },
];

export const DOSSIERS = [
  { nom: 'Enseignements de la nation', n: 6 },
  { nom: 'Conventions', n: 4 },
];
export const DOCS = [
  { titre: 'Le chemin de la croix', pages: 24 },
  { titre: 'Guide du dirigeant d’assemblée', pages: 18 },
];

/** Villes de la nation (plan 7) : ✓ = séance faite par leçon, grille du suivi de la ville. */
export const VILLES = [
  { nom: 'Paris', assemblees: 9 },
  { nom: 'Lyon', assemblees: 4 },
  { nom: 'Marseille', assemblees: 3 },
  { nom: 'Lille', assemblees: 3 },
  { nom: 'Bordeaux', assemblees: 2 },
  { nom: 'Toulouse', assemblees: 2 },
];

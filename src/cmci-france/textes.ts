/**
 * Textes de la vidéo « CMCI France » (D-PAYS-15, JP 11/11), en français seulement. AUCUN PRIX nulle
 * part (spec § 10). Aucune chaîne visible en dur hors de ce fichier, de `donnees.ts` et de la
 * configuration du pays (`config.ts`).
 *
 * - `APP` : libellés de l'app copiés à la lettre de shephr-app/mobile/utils/i18n/locales/fr.json
 *   (clé en commentaire), apostrophes droites comprises : la vidéo montre ce que l'utilisateur verra.
 *   Le nom du pays, le texte d'accueil et le logo ne sont JAMAIS ici : ils viennent de la configuration.
 * - `PANNEAUX` : le panneau de texte à droite du téléphone (partie, titre, une phrase) ; `*mot*` passe
 *   dans la couleur principale du pays ; `{nom}` et `{pays}` sont remplacés par `nomAffiche` et
 *   `nomPays` de la configuration (aucun nom de pays écrit ici). Typographie française : espace fine insécable (U+202F) avant
 *   ? ! ; et insécable (U+00A0) avant : et dans « ».
 * - `CARTONS` : ouverture et fin.
 */
const FINE = ' ';
const INSEC = ' ';

export const APP = {
  country: {
    title: 'Dans quel pays êtes-vous ?', // country.title
    subtitle:
      "L'application s'affiche aux couleurs de l'église de votre pays quand elle en a une. Vous pourrez changer ce choix dans votre profil.", // country.subtitle
    suggested: "Proposé d'après les réglages de votre téléphone", // country.suggested
    other: 'Autre pays', // country.other
    otherHint: 'Affichage Shephr standard', // country.otherHint
    changeLater: "Ce choix ne sert qu'à l'affichage : vous pourrez le modifier plus tard.", // country.changeLater
    continue: 'Continuer', // country.continue
  },
  auth: {
    welcome: 'Bienvenue', // auth.welcome
    loginTitle: 'Connexion', // auth.loginTitle
    email: 'Email ou identifiant', // auth.email
    password: 'Mot de passe', // auth.password
    passwordPlaceholder: 'Au moins 6 caractères', // auth.passwordPlaceholder
    signIn: 'Se connecter', // auth.signIn
    forgotPassword: 'Mot de passe oublié ?', // auth.forgotPassword
    noAccount: 'Nouveau dans shephr ?', // auth.noAccount
    newAccount: 'Créer un compte', // auth.newAccount
  },
  branding: {
    poweredBy: 'propulsé par Shephr', // branding.poweredBy
    website: 'Visiter le site', // branding.website
  },
  dashboard: {
    welcomeBack: 'Bon retour,', // dashboard.welcomeBack
    openEvents: 'Évènements', // dashboard.tiles.openEvents
    openEventsHint: 'Ouverts à tous', // dashboard.tiles.openEventsHint
    myRegistrations: 'Mes inscriptions', // dashboard.tiles.myRegistrations
    myRegistrationsHint: 'Évènements à venir', // dashboard.tiles.myRegistrationsHint
    joinAssembly: 'Rejoindre une assemblée', // dashboard.tiles.joinAssembly
    joinAssemblyHint: 'Quand vous voulez', // dashboard.tiles.joinAssemblyHint
    followUps: 'Personnes à suivre', // dashboard.tiles.followUps
    followUpsHint: 'Sans assemblée', // dashboard.tiles.followUpsHint
    membres: 'Membres', // dashboard.tiles.membres
    membresHint: 'Annuaire de votre périmètre', // dashboard.tiles.membresHint
    hierarchie: 'Hiérarchie', // dashboard.tiles.hierarchie
    hierarchieHint: 'Votre leadership', // dashboard.tiles.hierarchieHint
    documents: 'Documents', // dashboard.tiles.documents
    documentsHint: 'Enseignements à lire et partager', // dashboard.tiles.documentsHint
    study: 'Le Message de Bertoua', // study.tile.title
    studyHint: "Étude de l'assemblée", // study.tile.hint
    cityEntry: 'Suivi de la ville', // study.city.entry
  },
  tabs: {
    home: 'Accueil', // tabs.home
    goals: 'Objectifs', // tabs.goals
    assembly: 'Assemblée', // tabs.assembly
    events: 'Évènements', // tabs.events
    profile: 'Profil', // tabs.profile
  },
  events: {
    kicker: 'Évènements', // events.tab.kicker
    detailKicker: 'Évènement', // events.detail.kicker
    openBadge: 'Ouvert à tous', // events.open.badge
    openTitle: 'Évènements ouverts à tous', // events.open.title
    openSubtitleCity: (city: string) => `Les évènements ouverts de votre pays et de ${city}.`, // events.open.subtitleCity
    tabOpen: 'Ouverts à tous', // events.open.tabs.open
    tabMine: 'Mes inscriptions', // events.open.tabs.mine
    planned: 'Programmé', // events.status.PLANNED
    toClose: 'À clôturer', // events.agenda.toCloseBadge
    date: 'Date', // events.detail.date
    scope: 'Rattachement', // events.detail.scope
    place: 'Lieu', // events.declare.place
    levelLocality: 'Ville', // events.levels.LOCALITY
    levelCountry: 'Nation', // events.levels.COUNTRY
  },
  registration: {
    title: 'Vous venez ?', // events.registration.title
    hint: 'Inscrivez-vous pour que les organisateurs sachent qui vient.', // events.registration.hint
    consent: "J'accepte que les responsables de l'église voient mon nom et mes coordonnées pour me recontacter.", // events.registration.consent
    join: 'Je participe', // events.registration.join
    leave: 'Je ne participe plus', // events.registration.leave
    registered: 'Vous participez', // events.registration.registered
    registeredShort: 'Inscrit', // events.registration.registeredShort
    listTitle: (n: number) => (n > 1 ? `${n} inscrits` : `${n} inscrit`), // events.registration.listTitle_*
    counts: (r: number, a: number) => `${r} inscrits · ${a} venus — voir la liste et pointer`, // events.registration.counts
    screenTitle: 'Inscrits', // events.registration.screenTitle
    statRegistered: 'Inscrits', // events.registration.stat.registered
    statAttended: 'Venus', // events.registration.stat.attended
    statAbsent: 'Absents', // events.registration.stat.absent
    statUnmarked: 'Non pointés', // events.registration.stat.unmarked
    markHint: 'Pointez chaque inscrit : venu ou pas venu. Les compteurs saisis à la main ne changent pas.', // events.registration.markHint
    unattached: 'Sans assemblée', // events.registration.unattached
    registeredOn: (d: string) => `inscrit le ${d}`, // events.registration.registeredOn
    markAttended: 'Venu', // events.registration.mark.attended
    markAbsent: 'Pas venu', // events.registration.mark.absent
    markUnmarked: '—', // events.registration.mark.unmarked
  },
  followUps: {
    title: 'Personnes à suivre', // followUps.title
    subtitle: "Les personnes sans assemblée de votre ville ou de votre pays qui ont accepté d'être recontactées.", // followUps.subtitle
    call: 'Appeler', // followUps.call
    whatsapp: 'WhatsApp', // followUps.whatsapp
    email: 'E-mail', // followUps.email
    toFollow: 'À suivre', // followUps.filters.toFollow
    noShow: 'Inscrits non venus', // followUps.filters.noShow
    newThisMonth: 'Nouveaux ce mois', // followUps.filters.newThisMonth
    city: 'Ville', // followUps.filters.city
    allCities: 'Toutes les villes', // followUps.filters.allCities
    search: 'Nom, téléphone ou e-mail…', // followUps.filters.search
    status: {
      A_CONTACTER: 'À contacter',
      CONTACTEE: 'Contactée',
      INTEGREE: 'Intégrée à une assemblée',
      NE_SOUHAITE_PAS: 'Ne souhaite pas être recontactée',
    }, // followUps.status.*
    statusLabel: 'Statut', // followUps.statusLabel
    counts: (r: number, a: number, n: number) => `${r} inscriptions · ${a} venues · ${n} absences`, // followUps.counts
    consentOn: (d: string) => `Accord donné le ${d}`, // followUps.consentOn
    markContacted: 'Marquer comme contactée', // followUps.markContacted
    note: 'Note', // followUps.note
    notePlaceholder: 'Ce qui a été dit, la prochaine étape…', // followUps.notePlaceholder
  },
  assembly: {
    title: "Vie d'assemblée", // assemblyLife.title
    subtitle: "Réunions, comptes rendus et avancement des modules d'enseignement.", // assemblyLife.subtitle
    tabMeetings: 'Réunions', // assemblyLife.tabMeetings
    tabProgress: 'Avancement', // assemblyLife.tabProgress
    newReport: 'Nouveau CR', // assemblyLife.newReport
    attendees: (n: number) => `${n} présents`, // assemblyLife.attendees_other
    breadBreaking: 'Fraction de pain', // assemblyLife.breadBreaking
    journal: 'Journal PDF', // assemblyLife.journal.open
  },
  study: {
    title: 'Le Message de Bertoua', // study.tile.title
    hint: "Étude de l'assemblée", // study.tile.hint
    live: 'En cours', // study.tile.live
  },
  documents: {
    kicker: 'Enseignements', // documents.space.kicker
    title: 'Documents', // documents.space.title
    search: 'Rechercher un titre…', // documents.space.searchPlaceholder
    folders: 'Dossiers', // documents.space.folders
    documents: 'Documents', // documents.space.documents
    pages: (n: number) => `${n} pages`, // documents.space.pages_other
    count: (n: number) => `${n} documents`, // documents.space.documentCount_other
  },
  city: {
    title: 'Suivi de la ville', // study.city.title
    lockTitle: 'Suivi de la ville', // study.city.lock.title
    lockBody: "Cette fonctionnalité n'est pas activée pour votre église.", // study.city.lock.notActivated
    offerName: 'Offre Josué', // offers.national.name
    offerSubtitle: 'Le suivi de toute ma nation', // offers.national.subtitle
    learnMore: 'En savoir plus', // offers.learnMore
    tabs: ['Assemblées', 'Journal de la ville', 'Évènements'], // study.city.tabs.overview / journal / events
    cityCount: (n: number) => `${n} villes`, // study.city.cityCount_other
    lessonDone: 'faite', // study.city.lessonDone
  },
} as const;

/** Panneau de texte : `partie` (surtitre en capitales), `titre` (`*mot*` en couleur), `texte`. */
export interface TextePanneau {
  partie: string;
  titre: string;
  texte: string;
}

export const PANNEAUX = {
  paysChoix: {
    partie: '1 · LE PAYS',
    titre: `Dans quel pays${FINE}? *{pays}*`,
    texte: 'Au premier lancement, on choisit son pays. Une seule application dans les stores : Shephr.',
  },
  paysBascule: {
    partie: '1 · LE PAYS',
    titre: 'L’app passe *aux couleurs* de l’église',
    texte: 'Les couleurs, le logo et le nom de {nom}. Les changer ne demande aucune mise à jour sur les stores.',
  },
  accueil: {
    partie: '2 · L’ACCUEIL',
    titre: 'Le *mot d’accueil* de l’église',
    texte: `En tête de l’accueil, le logo et le texte de {nom}. En bas, «${INSEC}propulsé par Shephr${INSEC}».`,
  },
  ouvert: {
    partie: '3 · OUVERT À TOUS',
    titre: 'Une soirée à Paris, *ouverte à tous*',
    texte: 'Même sans assemblée, on voit les évènements ouverts de sa ville et de son pays.',
  },
  participe: {
    partie: '3 · OUVERT À TOUS',
    titre: `«${INSEC}*Je participe*${INSEC}»`,
    texte: 'Un accord, une touche : les organisateurs savent qui vient.',
  },
  inscrits: {
    partie: '4 · L’ORGANISATEUR',
    titre: 'La liste des *inscrits*',
    texte: `Nom, assemblée ou «${INSEC}sans assemblée${INSEC}», et de quoi les joindre.`,
  },
  pointage: {
    partie: '4 · L’ORGANISATEUR',
    titre: 'Après la soirée, *le pointage*',
    texte: 'Venu, pas venu : chacun est noté. Les compteurs de la soirée ne changent pas.',
  },
  suivre: {
    partie: '5 · LE SUIVI',
    titre: '*Personnes à suivre*',
    texte: 'Les inscrits non venus et les nouveaux venus, suivis par les dirigeants de leur ville et de leur pays.',
  },
  relance: {
    partie: '5 · LE SUIVI',
    titre: 'Un message *WhatsApp*',
    texte: 'Appeler, écrire sur WhatsApp ou par e-mail, depuis la fiche. Puis noter où l’on en est.',
  },
  reste: {
    partie: '6 · TOUTE L’APP',
    titre: 'Toute l’app *aux couleurs* du pays',
    texte: 'Vie d’assemblée, Message de Bertoua, Documents : tout ce que Shephr sait faire.',
  },
  josueVerrou: {
    partie: '7 · LE DIRIGEANT NATIONAL',
    titre: `Suivre *toute la nation*${FINE}?`,
    texte: 'Une ville sans suivi reste verrouillée, comme aujourd’hui.',
  },
  josueOuvert: {
    partie: '7 · LE DIRIGEANT NATIONAL',
    titre: 'L’*offre Josué*',
    texte: 'Pour le dirigeant national qui la prend : le suivi de toutes les villes de son pays. Elle se prend sur l’espace web.',
  },
} satisfies Record<string, TextePanneau>;

export type IdPanneau = keyof typeof PANNEAUX;

export const CARTONS = {
  ouverture: {
    surtitre: 'PRÉSENTATION',
    titre: ['Une application,', 'aux couleurs de votre église'],
  },
  fin: {
    disponible: 'Sur iPhone et Android',
  },
} as const;

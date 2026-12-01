import React from 'react';
import {
  IoArrowForward,
  IoHandRightOutline,
  IoHomeOutline,
  IoMegaphoneOutline,
  IoOpenOutline,
  IoPeopleOutline,
  IoPersonOutline,
  IoRadioButtonOff,
  IoRadioButtonOn,
} from 'react-icons/io5';
import { APP } from '../textes';
import { CLAIRE } from '../donnees';
import { alpha, teinte } from '../palette';
import { P, R, useC, useConfig } from '../theme';
import { BarreOnglets, Bouton, Carte, Champ, Ecran, Etiquette, Halo, LogoPays, Marque, PropulsePar, ZONE_SURE } from '../ui/app';

/**
 * Écrans du début du parcours, d'après shephr-app/mobile :
 * - `EcranPays` : app/country.tsx (premier lancement) ;
 * - `EcranConnexion` : app/(auth)/login.tsx (Wordmark aux couleurs du pays) ;
 * - `EcranAccueil` : app/(tabs)/home.tsx d'un compte sans assemblée (RG-PAYS-22) — en-tête au nom du
 *   pays, texte d'accueil, tuiles Évènements / Mes inscriptions / Rejoindre une assemblée, « propulsé
 *   par Shephr ».
 */

/** Pays de la liste publique (fictifs, pays configurés en tête puis ordre alphabétique). */
const AUTRES_PAYS = ['Belgique', 'Cameroun', 'Canada', "Côte d'Ivoire", 'Gabon', 'Suisse'];

/** Géométrie (points) de l'écran Pays : lignes à hauteur fixe pour viser les appuis. */
export const PAYS_GEO = {
  haut: ZONE_SURE + 24,
  ligneFrance: 252,
  continuer: 730,
};

const LignePays: React.FC<{ label: string; indication?: string; choisie: boolean; derniere?: boolean }> = ({ label, indication, choisie, derniere }) => {
  const c = useC();
  const Radio = choisie ? IoRadioButtonOn : IoRadioButtonOff;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '0 16px',
        height: indication ? 62 : 46,
        borderBottom: derniere ? undefined : `1px solid ${c.hair}`,
        background: choisie ? c.mossTint : undefined,
      }}
    >
      <Radio size={20} color={choisie ? c.moss : c.ink3} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 500, color: c.ink }}>{label}</div>
        {indication ? <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{indication}</div> : null}
      </div>
    </div>
  );
};

export const EcranPays: React.FC<{ choix: boolean }> = ({ choix }) => {
  const c = useC();
  const config = useConfig();
  return (
    <Ecran haut={PAYS_GEO.haut}>
      <div style={{ fontFamily: P.serif, fontSize: 28, color: c.mossDeep, letterSpacing: -0.4, marginTop: 8 }}>{APP.country.title}</div>
      <div style={{ fontSize: 13.5, color: c.ink2, marginTop: 6, lineHeight: '20px' }}>{APP.country.subtitle}</div>
      <Carte style={{ marginTop: 14, padding: '2px 0' }}>
        <LignePays label={config.nomPays} indication={APP.country.suggested} choisie={choix} />
        {AUTRES_PAYS.map((p) => (
          <LignePays key={p} label={p} choisie={false} />
        ))}
        <LignePays label={APP.country.other} indication={APP.country.otherHint} choisie={false} derniere />
      </Carte>
      <Etiquette style={{ marginTop: 14, lineHeight: '17px' }}>{APP.country.changeLater}</Etiquette>
      <div style={{ position: 'absolute', left: 20, right: 20, top: PAYS_GEO.continuer - 27 }}>
        <Bouton label={APP.country.continue} inactif={choix ? 0 : 1} iconeDroite={<IoArrowForward size={18} color={c.white} />} />
      </div>
    </Ecran>
  );
};

/** Sélecteur de langue (`LangSwitch`) : FR / EN. */
const Langues: React.FC = () => {
  const c = useC();
  return (
    <div style={{ display: 'flex', borderRadius: 99, padding: 3, background: c.mossTint, gap: 2 }}>
      {['FR', 'EN'].map((l, i) => (
        <div
          key={l}
          style={{
            padding: '5px 10px',
            borderRadius: 99,
            fontFamily: P.mono,
            fontSize: 11,
            fontWeight: 500,
            background: i === 0 ? c.paper : 'transparent',
            color: i === 0 ? c.moss : c.ink3,
          }}
        >
          {l}
        </div>
      ))}
    </div>
  );
};

export const EcranConnexion: React.FC<{ identifiant?: string }> = ({ identifiant }) => {
  const c = useC();
  return (
    <div style={{ position: 'absolute', inset: 0, background: c.parchment, fontFamily: P.sans, color: c.ink }}>
      <div style={{ position: 'absolute', top: ZONE_SURE + 40, left: 24, right: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Marque taille={40} />
        <Langues />
      </div>
      <div style={{ position: 'absolute', left: 24, right: 24, bottom: 58 }}>
        <Carte style={{ padding: '22px 20px' }}>
          <Etiquette style={{ marginBottom: 6 }}>{APP.auth.welcome}</Etiquette>
          <div style={{ fontFamily: P.serif, fontSize: 26, color: c.ink, marginBottom: 18, letterSpacing: -0.3 }}>{APP.auth.loginTitle}</div>
          <Etiquette style={{ marginBottom: 6 }}>{APP.auth.email}</Etiquette>
          <Champ valeur={identifiant} indication="vous@exemple.com" />
          <Etiquette style={{ marginBottom: 6, marginTop: 12 }}>{APP.auth.password}</Etiquette>
          <Champ indication={APP.auth.passwordPlaceholder} />
          <Bouton label={APP.auth.signIn} style={{ marginTop: 18 }} iconeDroite={<IoArrowForward size={18} color={c.white} />} />
          <div style={{ marginTop: 14, fontSize: 13, color: c.ink2 }}>{APP.auth.forgotPassword}</div>
          <div style={{ height: 1, background: c.hair, margin: '16px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span style={{ color: c.ink3 }}>{APP.auth.noAccount}</span>
            <span style={{ color: c.moss, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
              {APP.auth.newAccount}
              <IoArrowForward size={14} color={c.moss} />
            </span>
          </div>
        </Carte>
      </div>
    </div>
  );
};

/** `Tile` de l'accueil (home.tsx) : 48 % de large, 138 de haut au moins, rayon 22. */
export const Tuile: React.FC<{
  label: string;
  indication: string;
  Icone: React.ComponentType<{ size?: number; color?: string }>;
  ton: string;
  primaire?: boolean;
  pastille?: string;
}> = ({ label, indication, Icone, ton, primaire, pastille }) => {
  const c = useC();
  return (
    <div
      style={{
        width: '48%',
        minHeight: 138,
        padding: '16px 16px 14px',
        boxSizing: 'border-box',
        borderRadius: R.lg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        background: primaire ? c.mossSoft : c.paper,
        border: primaire ? undefined : `1px solid ${alpha(c.ombre, 0.07)}`,
        boxShadow: primaire ? `0 6px 12px ${alpha(c.mossDeep, 0.25)}` : undefined,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
          background: primaire ? alpha(c.parchment, 0.14) : teinte(ton, '1A'),
          border: primaire ? `1px solid ${alpha(c.parchment, 0.22)}` : undefined,
        }}
      >
        <Icone size={22} color={primaire ? c.white : ton} />
      </div>
      <div>
        <div style={{ fontFamily: P.serif, fontSize: 17, lineHeight: '20px', color: primaire ? c.white : c.ink, letterSpacing: -0.2 }}>{label}</div>
        <div style={{ marginTop: 3, fontSize: 11.5, color: primaire ? alpha(c.white, 0.65) : c.ink3 }}>{indication}</div>
      </div>
      {pastille ? (
        <div
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            fontFamily: P.mono,
            fontSize: 9.5,
            letterSpacing: 0.8,
            textTransform: 'uppercase',
            padding: '3px 7px',
            borderRadius: 99,
            color: c.white,
            background: c.clay,
          }}
        >
          {pastille}
        </div>
      ) : null}
    </div>
  );
};

export const ONGLETS_SANS_ASSEMBLEE = [
  { label: APP.tabs.home, Icone: IoHomeOutline },
  { label: APP.tabs.events, Icone: IoMegaphoneOutline },
  { label: APP.tabs.profile, Icone: IoPersonOutline },
];

/** En-tête de l'accueil : marque du pays, date, « Bon retour, {prénom}. », avatar. */
export const EnteteAccueil: React.FC<{ prenom: string; initiales: string }> = ({ prenom, initiales }) => {
  const c = useC();
  const config = useConfig();
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <LogoPays taille={40} />
        <div style={{ flex: 1, fontFamily: P.serif, fontSize: 20, color: c.moss, letterSpacing: -0.3 }}>{config.nomAffiche}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 18 }}>
        <div style={{ flex: 1 }}>
          {/* Format de home.tsx : « Novembre 18, 2026 ». */}
          <div style={{ fontSize: 13, color: c.ink3 }}>Novembre 18, 2026</div>
          <div style={{ fontFamily: P.serif, fontSize: 28, lineHeight: '32px', marginTop: 4, color: c.ink, letterSpacing: -0.45 }}>
            {APP.dashboard.welcomeBack}
            <br />
            <span style={{ fontStyle: 'italic' }}>{prenom}</span>.
          </div>
        </div>
        <div style={{ width: 42, height: 42, borderRadius: 21, background: c.moss, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.white, fontFamily: P.serif, fontSize: 18 }}>
          {initiales}
        </div>
      </div>
    </>
  );
};

/** Carte du texte d'accueil du pays (§ 4.6) et lien du site. */
export const CarteAccueil: React.FC = () => {
  const c = useC();
  const config = useConfig();
  return (
    <div style={{ marginBottom: 18, padding: '14px 16px', borderRadius: 14, background: c.paper, border: `1px solid ${c.hair}` }}>
      <div style={{ fontFamily: P.serif, fontSize: 18, lineHeight: '23px', color: c.mossDeep, letterSpacing: -0.2 }}>{config.accueil.fr.titre}</div>
      <div style={{ marginTop: 6, fontSize: 13.5, lineHeight: '20px', color: c.ink2 }}>{config.accueil.fr.texte}</div>
      {config.lienSite ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 8, fontSize: 13, fontWeight: 600, color: c.moss, textDecoration: 'underline' }}>
          {APP.branding.website}
          <IoOpenOutline size={13} color={c.moss} />
        </div>
      ) : null}
    </div>
  );
};

/** Accueil de Claire (sans assemblée). `defilement` : défilement de l'écran (points, négatif). */
export const EcranAccueil: React.FC<{ haloPropulse?: number }> = ({ haloPropulse = 0 }) => {
  const c = useC();
  return (
    <>
      <Ecran>
        <EnteteAccueil prenom={CLAIRE.prenom} initiales={CLAIRE.initiales} />
        <CarteAccueil />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Tuile label={APP.dashboard.openEvents} indication={APP.dashboard.openEventsHint} Icone={IoPeopleOutline} ton={c.moss} primaire />
          <Tuile label={APP.dashboard.myRegistrations} indication={APP.dashboard.myRegistrationsHint} Icone={IoHandRightOutline} ton={c.earthDeep} />
          <Tuile label={APP.dashboard.joinAssembly} indication={APP.dashboard.joinAssemblyHint} Icone={IoHomeOutline} ton={c.mossSoft} />
        </div>
        <div style={{ margin: '0 70px' }}>
          <Halo intensite={haloPropulse} rayon={8} marge={6}>
            <PropulsePar haut={16} />
          </Halo>
        </div>
      </Ecran>
      <BarreOnglets onglets={ONGLETS_SANS_ASSEMBLEE} actif={0} />
    </>
  );
};

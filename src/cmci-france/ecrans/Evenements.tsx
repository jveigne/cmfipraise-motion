import React from 'react';
import {
  IoCalendarOutline,
  IoCallOutline,
  IoCheckmarkCircle,
  IoCheckmarkCircleOutline,
  IoChevronBack,
  IoChevronForward,
  IoHandRightOutline,
  IoLogoWhatsapp,
  IoMailOutline,
  IoPeopleOutline,
  IoTimeOutline,
} from 'react-icons/io5';
import { APP } from '../textes';
import { EVENEMENTS, INSCRITS, NB_INSCRITS, type EvtOuvert, type Inscrit } from '../donnees';
import { P, useC } from '../theme';
import { BarreOnglets, Bouton, CaseAccord, Carte, Ecran, Halo, Kicker, LigneDetail, PastilleEvt, SousTitre, TitreEcran } from '../ui/app';
import { ONGLETS_SANS_ASSEMBLEE } from './Debut';

/**
 * Évènements ouverts à tous et inscriptions, d'après shephr-app/mobile :
 * - `EcranOuverts` : components/EventOpenView.tsx (onglet « Évènements » d'un compte sans assemblée) ;
 * - `EcranDetail` : app/events/[id].tsx — pastilles, `EventRegistrationBlock` (« Je participe ») pour
 *   Claire, carte « N inscrits » pour l'organisateur (`canEdit`) ;
 * - `EcranInscrits` : app/events/registrations.tsx — compteurs, pointage venu / pas venu / —.
 */

export const Retour: React.FC = () => {
  const c = useC();
  return <IoChevronBack size={22} color={c.ink2} />;
};

const LigneOuvert: React.FC<{ evt: EvtOuvert; inscrit?: boolean; halo?: number }> = ({ evt, inscrit, halo = 0 }) => {
  const c = useC();
  return (
    <Halo intensite={halo} rayon={22}>
      <Carte style={{ marginTop: 10, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: c.mossTint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IoCalendarOutline size={18} color={c.moss} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14.5, fontWeight: 600, color: c.ink }}>{evt.titre}</div>
          <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{evt.date}</div>
          <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{[evt.noeud, evt.lieu].join(' · ')}</div>
          {inscrit ? (
            <div style={{ display: 'flex', marginTop: 4 }}>
              <PastilleEvt ton={c.moss} icone={<IoCheckmarkCircleOutline size={11} />} texte={APP.registration.registeredShort} />
            </div>
          ) : null}
        </div>
        <IoChevronForward size={16} color={c.ink3} />
      </Carte>
    </Halo>
  );
};

/** Géométrie : centre de la première ligne d'évènement (appui). */
export const OUVERTS_GEO = { premiere: 262 };

export const EcranOuverts: React.FC<{ ville: string; halo?: number; inscrit?: boolean }> = ({ ville, halo = 0, inscrit }) => {
  const c = useC();
  return (
    <>
      <Ecran>
        <Kicker haut={6}>{APP.events.kicker}</Kicker>
        <TitreEcran>{APP.events.openTitle}</TitreEcran>
        <SousTitre>{APP.events.openSubtitleCity(ville)}</SousTitre>
        <div style={{ display: 'flex', marginTop: 18, marginBottom: 6, background: c.mossTint, borderRadius: 99, padding: 3 }}>
          {[APP.events.tabOpen, APP.events.tabMine].map((t, i) => (
            <div
              key={t}
              style={{
                flex: 1,
                padding: '9px 0',
                borderRadius: 99,
                textAlign: 'center',
                fontSize: 13,
                fontWeight: 600,
                color: i === 0 ? c.moss : c.ink3,
                background: i === 0 ? c.paper : 'transparent',
              }}
            >
              {t}
            </div>
          ))}
        </div>
        {EVENEMENTS.map((e, i) => (
          <LigneOuvert key={e.titre} evt={e} halo={i === 0 ? halo : 0} inscrit={i === 0 && inscrit} />
        ))}
      </Ecran>
      <BarreOnglets onglets={ONGLETS_SANS_ASSEMBLEE} actif={1} />
    </>
  );
};

/** Bloc « Vous venez ? » (`EventRegistrationBlock`). */
const BlocInscription: React.FC<{ accord: boolean; inscrit: boolean; haloBouton?: number }> = ({ accord, inscrit, haloBouton = 0 }) => {
  const c = useC();
  return (
    <Carte variante="tinted" style={{ marginTop: 16, padding: '14px 16px' }}>
      {inscrit ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <IoCheckmarkCircle size={20} color={c.moss} />
            <div style={{ fontFamily: P.serif, fontSize: 18, color: c.ink, letterSpacing: -0.2 }}>{APP.registration.registered}</div>
          </div>
          <Bouton label={APP.registration.leave} variante="ghost" hauteur={44} style={{ marginTop: 10 }} />
        </>
      ) : (
        <>
          <div style={{ fontFamily: P.serif, fontSize: 18, color: c.ink, letterSpacing: -0.2 }}>{APP.registration.title}</div>
          <div style={{ fontSize: 12.5, color: c.ink2, marginTop: 4, lineHeight: '18px' }}>{APP.registration.hint}</div>
          <div style={{ marginTop: 8 }}>
            <CaseAccord cochee={accord} label={APP.registration.consent} />
          </div>
          <Halo intensite={haloBouton} rayon={18}>
            <Bouton
              label={APP.registration.join}
              hauteur={48}
              inactif={accord ? 0 : 1}
              style={{ marginTop: 10 }}
              icone={<IoHandRightOutline size={18} color={c.white} />}
            />
          </Halo>
        </>
      )}
    </Carte>
  );
};

/** Géométrie (points) de l'écran de détail de Claire. */
export const DETAIL_GEO = { caseAccord: { x: 46, y: 337 }, bouton: 424, inscrits: 262 };

export const EcranDetail: React.FC<{
  vue: 'membre' | 'organisateur';
  accord?: boolean;
  inscrit?: boolean;
  haloBouton?: number;
  haloInscrits?: number;
}> = ({ vue, accord = false, inscrit = false, haloBouton = 0, haloInscrits = 0 }) => {
  const c = useC();
  const evt = EVENEMENTS[0];
  return (
    <Ecran>
      <Retour />
      <Kicker>{APP.events.detailKicker}</Kicker>
      <TitreEcran>{evt.type}</TitreEcran>
      <div style={{ fontSize: 14, color: c.ink2, marginTop: 4 }}>{evt.titre}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
        {vue === 'organisateur' ? (
          <PastilleEvt ton={c.clay} icone={<IoTimeOutline size={11} />} texte={APP.events.toClose} />
        ) : (
          <PastilleEvt ton={c.earthDeep} icone={<IoCalendarOutline size={11} />} texte={APP.events.planned} />
        )}
        <PastilleEvt ton={c.earthDeep} icone={<IoPeopleOutline size={11} />} texte={APP.events.openBadge} />
      </div>
      {vue === 'membre' ? <BlocInscription accord={accord} inscrit={inscrit} haloBouton={haloBouton} /> : null}
      {vue === 'organisateur' ? (
        <Halo intensite={haloInscrits} rayon={22}>
          <Carte style={{ marginTop: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <IoPeopleOutline size={20} color={c.moss} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: c.ink }}>{APP.registration.listTitle(NB_INSCRITS)}</div>
              <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{APP.registration.counts(NB_INSCRITS, 0)}</div>
            </div>
            <IoChevronForward size={16} color={c.ink3} />
          </Carte>
        </Halo>
      ) : null}
      <Carte style={{ marginTop: 14, padding: '4px 16px' }}>
        <LigneDetail label={APP.events.date} valeur={evt.date} />
        <LigneDetail label={APP.events.scope} valeur={`${evt.noeud} · ${APP.events.levelLocality}`} />
        <LigneDetail label={APP.events.place} valeur={evt.lieu} derniere />
      </Carte>
    </Ecran>
  );
};

/** Boutons Appeler / WhatsApp / E-mail (`ContactButtons`). */
export const BoutonsContact: React.FC<{ compact?: boolean; haloWhatsapp?: number }> = ({ compact, haloWhatsapp = 0 }) => {
  const c = useC();
  const h = compact ? 38 : 44;
  const t = compact ? 14 : 15;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
      <Bouton label={APP.followUps.call} variante="soft" hauteur={h} taille={t} style={{ flexGrow: 1, padding: compact ? '0 10px' : '0 12px' }} icone={<IoCallOutline size={16} color={c.mossDeep} />} />
      <div style={{ flexGrow: 1 }}>
        <Halo intensite={haloWhatsapp} rayon={18}>
          <Bouton label={APP.followUps.whatsapp} variante="soft" hauteur={h} taille={t} style={{ padding: compact ? '0 10px' : '0 12px' }} icone={<IoLogoWhatsapp size={16} color={c.mossDeep} />} />
        </Halo>
      </div>
      <Bouton label={APP.followUps.email} variante="ghost" hauteur={h} taille={t} style={{ flexGrow: 1, padding: compact ? '0 10px' : '0 12px' }} icone={<IoMailOutline size={16} color={c.moss} />} />
    </div>
  );
};

const Compteur: React.FC<{ label: string; valeur: number }> = ({ label, valeur }) => {
  const c = useC();
  return (
    <div style={{ flex: 1, textAlign: 'center', padding: '10px 0', borderRadius: 14, background: c.paper, border: `1px solid ${c.hair}` }}>
      <div style={{ fontFamily: P.serif, fontSize: 20, color: c.ink }}>{valeur}</div>
      <div style={{ fontSize: 11, color: c.ink3, marginTop: 2 }}>{label}</div>
    </div>
  );
};

const LigneInscrit: React.FC<{ i: Inscrit; marque: boolean | null | undefined }> = ({ i, marque }) => {
  const c = useC();
  const choix: { v: boolean | null; label: string }[] = [
    { v: true, label: APP.registration.markAttended },
    { v: false, label: APP.registration.markAbsent },
    { v: null, label: APP.registration.markUnmarked },
  ];
  const actuel = marque === undefined ? null : marque;
  return (
    <Carte style={{ marginTop: 10, padding: '12px 14px' }}>
      <div style={{ fontSize: 15, fontWeight: 600, color: c.ink }}>{i.nom}</div>
      <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>
        {i.assemblee ?? APP.registration.unattached} · {APP.registration.registeredOn(i.inscritLe)}
      </div>
      <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{[i.tel, i.email].join(' · ')}</div>
      <BoutonsContact compact />
      <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
        {choix.map((m) => {
          const on = actuel === m.v;
          return (
            <div
              key={m.label}
              style={{
                padding: '7px 12px',
                borderRadius: 99,
                border: `1px solid ${on ? c.moss : c.hairStrong}`,
                background: on ? c.moss : 'transparent',
                fontSize: 12.5,
                fontWeight: 600,
                color: on ? c.white : c.ink2,
              }}
            >
              {m.label}
            </div>
          );
        })}
      </div>
    </Carte>
  );
};

/** Géométrie : hauteur d'une ligne d'inscrit et décalage des boutons de pointage (points). */
export const INSCRITS_GEO = { premiere: 246, hauteur: 180, venu: { x: 66, dy: 188 }, pasVenu: { x: 143, dy: 188 } };

/** `marques[i]` : pointage affiché de l'inscrit i (undefined = non pointé). */
export const EcranInscrits: React.FC<{ marques: (boolean | null | undefined)[]; defilement?: number }> = ({ marques, defilement = 0 }) => {
  const c = useC();
  const venus = marques.filter((m) => m === true).length;
  const absents = marques.filter((m) => m === false).length;
  return (
    <Ecran defilement={defilement}>
      <Retour />
      <Kicker>{APP.events.kicker}</Kicker>
      <TitreEcran>{APP.registration.screenTitle}</TitreEcran>
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <Compteur label={APP.registration.statRegistered} valeur={NB_INSCRITS} />
        <Compteur label={APP.registration.statAttended} valeur={venus} />
        <Compteur label={APP.registration.statAbsent} valeur={absents} />
        <Compteur label={APP.registration.statUnmarked} valeur={NB_INSCRITS - venus - absents} />
      </div>
      <div style={{ marginTop: 10, fontSize: 12, color: c.ink3, lineHeight: '17px' }}>{APP.registration.markHint}</div>
      {INSCRITS.map((i, k) => (
        <LigneInscrit key={i.nom} i={i} marque={marques[k]} />
      ))}
    </Ecran>
  );
};

import React from 'react';
import {
  IoAdd,
  IoBookOutline,
  IoCheckmark,
  IoChevronForward,
  IoDocumentTextOutline,
  IoFlagOutline,
  IoFolderOutline,
  IoHomeOutline,
  IoLockClosed,
  IoMegaphoneOutline,
  IoOpenOutline,
  IoPersonOutline,
  IoSchoolOutline,
  IoSearch,
} from 'react-icons/io5';
import { APP } from '../textes';
import { DOCS, DOSSIERS, LECONS, REUNIONS, VILLES } from '../donnees';
import { teinte } from '../palette';
import { P, R, useC } from '../theme';
import { BarreOnglets, Bouton, Carte, Champ, Ecran, Etiquette, Halo, Kicker, PastilleEvt, Puce, SousTitre, TitreEcran } from '../ui/app';
import { Retour } from './Evenements';

/**
 * Le reste de l'app aux couleurs du pays (plan 7) et le suivi de la ville (plan 8), d'après
 * shephr-app/mobile : app/(tabs)/assembly (Vie d'assemblée), app/study/index (Le Message de
 * Bertoua), app/documents/index (Documents), app/study/city + components/StudyCityLock /
 * FeatureLock (verrou neutre, nom de l'offre, « En savoir plus » — AUCUN prix ni bouton, D-ABO-13).
 */

export const ONGLETS_DIRIGEANT = [
  { label: APP.tabs.home, Icone: IoHomeOutline },
  { label: APP.tabs.goals, Icone: IoFlagOutline },
  { label: APP.tabs.assembly, Icone: IoBookOutline },
  { label: APP.tabs.events, Icone: IoMegaphoneOutline },
  { label: APP.tabs.profile, Icone: IoPersonOutline },
];

/** Onglets en pilule (`tabRow` des écrans). */
const Onglets: React.FC<{ libelles: readonly string[]; actif: number; taille?: number }> = ({ libelles, actif, taille = 13 }) => {
  const c = useC();
  return (
    <div style={{ display: 'flex', marginTop: 16, background: c.mossTint, borderRadius: 99, padding: 3 }}>
      {libelles.map((t, i) => (
        <div
          key={t}
          style={{
            flex: 1,
            padding: '9px 0',
            borderRadius: 99,
            textAlign: 'center',
            fontSize: taille,
            fontWeight: 600,
            whiteSpace: 'nowrap',
            color: i === actif ? c.moss : c.ink3,
            background: i === actif ? c.paper : 'transparent',
          }}
        >
          {t}
        </div>
      ))}
    </div>
  );
};

export const EcranAssemblee: React.FC = () => {
  const c = useC();
  return (
    <>
      <Ecran>
        <TitreEcran haut={8}>{APP.assembly.title}</TitreEcran>
        <SousTitre>{APP.assembly.subtitle}</SousTitre>
        <div style={{ marginTop: 14 }}>
          <Champ valeur="Paris Est" />
        </div>
        <Onglets libelles={[APP.assembly.tabMeetings, APP.assembly.tabProgress]} actif={0} />
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <Bouton label={APP.assembly.newReport} hauteur={46} style={{ flex: 1 }} icone={<IoAdd size={18} color={c.white} />} />
          <Bouton label={APP.assembly.journal} variante="ghost" hauteur={46} style={{ flex: 1 }} />
        </div>
        {REUNIONS.map((r) => (
          <Carte key={r.date} style={{ marginTop: 10, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: P.serif, fontSize: 16.5, color: c.ink }}>{r.date}</div>
              <div style={{ fontSize: 12.5, color: c.ink3, marginTop: 3 }}>
                {APP.assembly.attendees(r.presents)}
                {r.pain ? ` · ${APP.assembly.breadBreaking}` : ''}
              </div>
            </div>
            <IoChevronForward size={16} color={c.ink3} />
          </Carte>
        ))}
      </Ecran>
      <BarreOnglets onglets={ONGLETS_DIRIGEANT} actif={2} />
    </>
  );
};

export const EcranEtude: React.FC = () => {
  const c = useC();
  return (
    <Ecran>
      <Retour />
      <Kicker>{APP.study.hint}</Kicker>
      <TitreEcran>{APP.study.title}</TitreEcran>
      <div style={{ marginTop: 14 }}>
        <Champ valeur="Paris Est" />
      </div>
      <Carte style={{ marginTop: 14, padding: '14px 16px', background: c.moss, border: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <IoSchoolOutline size={20} color={c.white} />
          <div style={{ fontFamily: P.serif, fontSize: 18, color: c.white }}>{LECONS[1].titre}</div>
        </div>
        <div style={{ display: 'flex', marginTop: 8 }}>
          <div style={{ fontFamily: P.mono, fontSize: 9.5, letterSpacing: 0.8, textTransform: 'uppercase', padding: '3px 7px', borderRadius: 99, color: c.white, background: c.clay }}>
            {APP.study.live}
          </div>
        </div>
      </Carte>
      {LECONS.map((l) => (
        <Carte key={l.titre} style={{ marginTop: 10, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: l.etat === 'faite' ? c.moss : l.etat === 'en cours' ? teinte(c.earth, '33') : c.mossTint,
            }}
          >
            {l.etat === 'faite' ? <IoCheckmark size={16} color={c.white} /> : null}
          </div>
          <div style={{ flex: 1, fontSize: 14.5, fontWeight: 600, color: c.ink }}>{l.titre}</div>
          <div style={{ fontSize: 12, color: l.etat === 'en cours' ? c.earthDeep : c.ink3 }}>{l.etat}</div>
        </Carte>
      ))}
    </Ecran>
  );
};

export const EcranDocuments: React.FC = () => {
  const c = useC();
  return (
    <Ecran>
      <Retour />
      <Kicker>{APP.documents.kicker}</Kicker>
      <TitreEcran>{APP.documents.title}</TitreEcran>
      <div style={{ marginTop: 14 }}>
        <Champ indication={APP.documents.search} icone={<IoSearch size={15} color={c.ink3} />} />
      </div>
      <Etiquette style={{ marginTop: 18, marginBottom: 2 }}>{APP.documents.folders}</Etiquette>
      {DOSSIERS.map((d) => (
        <Carte key={d.nom} style={{ marginTop: 8, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <IoFolderOutline size={20} color={c.earthDeep} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14.5, fontWeight: 600, color: c.ink }}>{d.nom}</div>
            <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{APP.documents.count(d.n)}</div>
          </div>
          <IoChevronForward size={16} color={c.ink3} />
        </Carte>
      ))}
      <Etiquette style={{ marginTop: 18, marginBottom: 2 }}>{APP.documents.documents}</Etiquette>
      {DOCS.map((d) => (
        <Carte key={d.titre} style={{ marginTop: 8, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 52, borderRadius: 6, background: c.mossTint2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IoDocumentTextOutline size={20} color={c.moss} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: P.serif, fontSize: 16, color: c.ink }}>{d.titre}</div>
            <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{APP.documents.pages(d.pages)}</div>
          </div>
        </Carte>
      ))}
    </Ecran>
  );
};

/** Gabarit fictif du verrou (`FakePreview`) : blocs sans texte, rien de lisible. */
const FauxApercu: React.FC = () => {
  const c = useC();
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 14, filter: 'blur(5px)' }}>
      {Array.from({ length: 5 }).map((_, r) => (
        <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ height: 12, borderRadius: 6, width: 70 + ((r * 37) % 50), background: c.hairStrong }} />
          <div style={{ display: 'flex', gap: 6, flex: 1, justifyContent: 'flex-end' }}>
            {Array.from({ length: 7 }).map((__, k) => (
              <div key={k} style={{ width: 18, height: 18, borderRadius: 5, background: (r + k) % 3 !== 0 && k < 7 - r ? c.mossSoft : c.mossTint2 }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

/** `StudyCityLock` d'un coordinateur national : offre Josué, « En savoir plus ». Aucun prix. */
const Verrou: React.FC<{ halo: number }> = ({ halo }) => {
  const c = useC();
  return (
    <div style={{ marginTop: 16, minHeight: 300, borderRadius: R.md, overflow: 'hidden', background: c.paper, border: `1px solid ${c.hair}`, position: 'relative', display: 'flex', alignItems: 'center' }}>
      <FauxApercu />
      <div style={{ position: 'absolute', inset: 0, background: c.paper2, opacity: 0.55 }} />
      <div style={{ position: 'relative', width: '100%', padding: '28px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center' }}>
        <div style={{ width: 44, height: 44, borderRadius: 22, background: c.paper2, border: `1px solid ${c.hairStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IoLockClosed size={20} color={c.moss} />
        </div>
        <div style={{ fontFamily: P.serif, fontSize: 18, color: c.ink, letterSpacing: -0.2 }}>{APP.city.lockTitle}</div>
        <div style={{ fontSize: 14, color: c.ink2, lineHeight: '20px' }}>{APP.city.lockBody}</div>
        <Halo intensite={halo} rayon={8} marge={6}>
          <div style={{ fontSize: 12, color: c.ink3, letterSpacing: 0.2 }}>
            {APP.city.offerName} · {APP.city.offerSubtitle}
          </div>
        </Halo>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 0', fontSize: 14, fontWeight: 600, color: c.moss, textDecoration: 'underline' }}>
          {APP.city.learnMore}
          <IoOpenOutline size={14} color={c.moss} />
        </div>
      </div>
    </div>
  );
};

/** Grille assemblées × leçons (`overview` du suivi de la ville), données fictives. */
const Grille: React.FC = () => {
  const c = useC();
  const assemblees = ['Lyon Centre', 'Lyon Est', 'Villeurbanne', 'Vénissieux'];
  return (
    <Carte style={{ marginTop: 16, padding: '6px 14px' }}>
      {assemblees.map((a, r) => (
        <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 0', borderBottom: r < assemblees.length - 1 ? `1px solid ${c.hair}` : undefined }}>
          <div style={{ flex: 1, fontSize: 13.5, fontWeight: 600, color: c.ink }}>{a}</div>
          <div style={{ display: 'flex', gap: 5 }}>
            {Array.from({ length: 6 }).map((_, k) => {
              const fait = k < 6 - r - (r % 2);
              return (
                <div
                  key={k}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: fait ? c.moss : c.mossTint,
                    color: fait ? c.white : c.ink3,
                    fontSize: 11,
                  }}
                >
                  {fait ? <IoCheckmark size={13} color={c.white} /> : '–'}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </Carte>
  );
};

/** Suivi de la ville d'un coordinateur national : `ouvert` = offre Josué active. */
export const EcranVille: React.FC<{ ouvert: boolean; haloOffre?: number }> = ({ ouvert, haloOffre = 0 }) => {
  const c = useC();
  return (
    <Ecran>
      <Retour />
      <Kicker>{APP.study.title}</Kicker>
      <TitreEcran>{APP.city.title}</TitreEcran>
      <SousTitre>{APP.city.cityCount(VILLES.length)}</SousTitre>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        {VILLES.map((v, i) => (
          <div key={v.nom} style={{ position: 'relative' }}>
            <Puce label={v.nom} choisie={i === 1} />
            {!ouvert && i > 0 ? (
              <div style={{ position: 'absolute', right: -3, top: -5, width: 16, height: 16, borderRadius: 8, background: c.paper, border: `1px solid ${c.hairStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IoLockClosed size={9} color={c.ink3} />
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <Onglets libelles={APP.city.tabs} actif={0} taille={12} />
      {ouvert ? (
        <>
          <Grille />
          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            <PastilleEvt ton={c.moss} icone={<IoCheckmark size={11} />} texte={`${APP.city.tabs[0]} · ${VILLES[1].assemblees}`} />
            <PastilleEvt ton={c.earthDeep} icone={<IoBookOutline size={11} />} texte={APP.city.tabs[1]} />
            <PastilleEvt ton={c.earthDeep} icone={<IoMegaphoneOutline size={11} />} texte={APP.city.tabs[2]} />
          </div>
        </>
      ) : (
        <Verrou halo={haloOffre} />
      )}
    </Ecran>
  );
};

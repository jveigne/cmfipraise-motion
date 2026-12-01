import React from 'react';
import { IoCheckmarkDoneOutline, IoChevronBack, IoChevronDown, IoChevronForward, IoSearch, IoSend } from 'react-icons/io5';
import { APP } from '../textes';
import { FICHE, PERSONNES } from '../donnees';
import { alpha, mix } from '../palette';
import { P, useC } from '../theme';
import { Bouton, Carte, Champ, Ecran, Etiquette, Halo, Kicker, Puce, SousTitre, TitreEcran } from '../ui/app';
import { BoutonsContact, Retour } from './Evenements';

/**
 * « Personnes à suivre », d'après shephr-app/mobile :
 * - `EcranPersonnes` : app/follow-ups/index.tsx (filtres de statut, « Inscrits non venus »,
 *   « Nouveaux ce mois », ville, recherche ; une ligne par personne) ;
 * - `EcranFiche` : app/follow-ups/[userId].tsx (coordonnées, Appeler / WhatsApp / E-mail, statut, note) ;
 * - `EcranConversation` : la messagerie ouverte par le bouton WhatsApp (`https://wa.me/…`, sans message
 *   imposé) — conversation STYLISÉE, sans marque, aux couleurs neutres de la palette.
 */

export const PERSONNES_GEO = { filtreNonVenus: { x: 93, y: 262 }, premiere: 476 };

export const EcranPersonnes: React.FC<{ nonVenus: boolean; halo?: number }> = ({ nonVenus, halo = 0 }) => {
  const c = useC();
  const liste = PERSONNES.filter((p) => !nonVenus || !p.sansAbsence);
  return (
    <Ecran>
      <Retour />
      <TitreEcran haut={8}>{APP.followUps.title}</TitreEcran>
      <SousTitre>{APP.followUps.subtitle}</SousTitre>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        <Puce label={APP.followUps.toFollow} choisie />
        <Puce label={APP.followUps.status.A_CONTACTER} />
        <Puce label={APP.followUps.status.CONTACTEE} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        <Puce label={APP.followUps.noShow} choisie={nonVenus} />
        <Puce label={APP.followUps.newThisMonth} />
      </div>
      <Etiquette style={{ marginTop: 14, marginBottom: 6 }}>{APP.followUps.city}</Etiquette>
      <div style={{ position: 'relative' }}>
        <Champ valeur={APP.followUps.allCities} />
        <div style={{ position: 'absolute', right: 14, top: 15 }}>
          <IoChevronDown size={16} color={c.ink3} />
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <Champ indication={APP.followUps.search} icone={<IoSearch size={15} color={c.ink3} />} />
      </div>
      {liste.map((p, i) => (
        <Halo key={p.nom} intensite={i === 0 ? halo : 0} rayon={22}>
          <Carte style={{ marginTop: 10, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: c.ink }}>{p.nom}</div>
              <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{[APP.followUps.status[p.statut], p.ville].join(' · ')}</div>
              <div style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{APP.followUps.counts(p.inscriptions, p.venues, p.absences)}</div>
            </div>
            <IoChevronForward size={16} color={c.ink3} />
          </Carte>
        </Halo>
      ))}
    </Ecran>
  );
};

export const FICHE_GEO = { whatsapp: { x: 271, y: 288 } };

export const EcranFiche: React.FC<{ haloWhatsapp?: number; contactee?: boolean }> = ({ haloWhatsapp = 0, contactee }) => {
  const c = useC();
  const statut = contactee ? 'CONTACTEE' : 'A_CONTACTER';
  return (
    <Ecran>
      <Retour />
      <Kicker>{APP.followUps.title}</Kicker>
      <TitreEcran>{FICHE.nom}</TitreEcran>
      <SousTitre>{[APP.followUps.status[statut], PERSONNES[0].ville].join(' · ')}</SousTitre>
      <Carte style={{ marginTop: 16, padding: '14px 16px' }}>
        <div style={{ fontSize: 14.5, color: c.ink, marginTop: 2 }}>{FICHE.tel}</div>
        <div style={{ fontSize: 14.5, color: c.ink, marginTop: 2 }}>{FICHE.email}</div>
        <BoutonsContact haloWhatsapp={haloWhatsapp} />
        <div style={{ fontSize: 12, color: c.ink3, marginTop: 8 }}>{APP.followUps.consentOn(FICHE.accord)}</div>
      </Carte>
      <Etiquette style={{ marginTop: 22, marginBottom: 8 }}>{APP.followUps.statusLabel}</Etiquette>
      <div style={{ display: 'flex', gap: 8 }}>
        <Puce label={APP.followUps.status.A_CONTACTER} choisie={!contactee} />
        <Puce label={APP.followUps.status.CONTACTEE} choisie={contactee} />
      </div>
      <Bouton
        label={APP.followUps.markContacted}
        variante="soft"
        hauteur={46}
        style={{ marginTop: 12 }}
        icone={<IoCheckmarkDoneOutline size={17} color={c.mossDeep} />}
      />
      <Etiquette style={{ marginTop: 20, marginBottom: 8 }}>{APP.followUps.note}</Etiquette>
      <Champ indication={APP.followUps.notePlaceholder} hauteur={96} />
    </Ecran>
  );
};

/** Messagerie stylisée : `saisie` = part du message déjà tapée (0 → 1) ; `envoye` affiche la bulle. */
export const EcranConversation: React.FC<{ saisie: number; envoye: boolean }> = ({ saisie, envoye }) => {
  const c = useC();
  const message = FICHE.message.join('\n\n');
  const ecrit = Math.round(saisie * message.length);
  const fondFil = mix(c.paper2, c.parchmentDeep, 0.35);
  return (
    <div style={{ position: 'absolute', inset: 0, background: fondFil, fontFamily: P.sans }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 116, background: c.paper, borderBottom: `1px solid ${c.hair}`, display: 'flex', alignItems: 'flex-end', padding: '0 16px 14px', boxSizing: 'border-box', gap: 10 }}>
        <IoChevronBack size={22} color={c.ink2} />
        <div style={{ width: 38, height: 38, borderRadius: 19, background: c.mossTint2, color: c.mossDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 14 }}>JB</div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: c.ink }}>{FICHE.nom}</div>
          <div style={{ fontSize: 12, color: c.ink3 }}>{FICHE.tel}</div>
        </div>
      </div>
      {envoye ? (
        <div style={{ position: 'absolute', right: 14, top: 150, maxWidth: 290, padding: '10px 12px', borderRadius: '16px 16px 4px 16px', background: mix(c.moss, c.paper2, 0.82), color: c.ink, fontSize: 14, lineHeight: '20px', whiteSpace: 'pre-wrap', boxShadow: `0 1px 2px ${alpha(c.ombre, 0.12)}` }}>
          {message}
          <div style={{ textAlign: 'right', fontSize: 11, color: c.ink3, marginTop: 4 }}>
            19:42 <IoCheckmarkDoneOutline size={13} color={c.moss} style={{ verticalAlign: -2 }} />
          </div>
        </div>
      ) : null}
      <div style={{ position: 'absolute', left: 10, right: 10, bottom: 34, display: 'flex', alignItems: 'flex-end', gap: 8 }}>
        <div style={{ flex: 1, minHeight: 44, maxHeight: 220, overflow: 'hidden', borderRadius: 22, background: c.paper, border: `1px solid ${c.hair}`, padding: '11px 16px', boxSizing: 'border-box', fontSize: 14.5, lineHeight: '20px', color: ecrit > 0 && !envoye ? c.ink : c.ink3, whiteSpace: 'pre-wrap' }}>
          {envoye || ecrit === 0 ? 'Message' : message.slice(0, ecrit)}
          {!envoye && ecrit > 0 ? <span style={{ display: 'inline-block', width: 2, height: 17, background: c.moss, verticalAlign: -3, marginLeft: 1 }} /> : null}
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 22, background: c.moss, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IoSend size={18} color={c.white} />
        </div>
      </div>
    </div>
  );
};

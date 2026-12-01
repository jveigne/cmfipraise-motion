import React, { createContext, useContext } from 'react';
import { CONFIG_CMCI_FRANCE, type ConfigPays } from './config';
import { paletteFor, type Palette } from './palette';

/**
 * Contexte de la vidéo : la configuration du pays (prop de la composition) et la palette en
 * vigueur. `Theme` peut être imbriqué : au plan 2, l'écran « Pays » est d'abord dessiné en Shephr
 * standard (`palette` = `SHEPHR`), puis l'app se recharge aux couleurs du pays.
 *
 * Polices : celles de Shephr pour tous les pays (D-PAYS-08) — `P` de `src/evenements/theme.ts`.
 */
export { P, R } from '../evenements/theme';

interface Contexte {
  config: ConfigPays;
  /** Palette du pays (toujours celle de `config`), pour l'habillage de la vidéo. */
  pays: Palette;
  /** Palette en vigueur dans l'écran dessiné (Shephr standard ou pays). */
  c: Palette;
}

const Ctx = createContext<Contexte>({
  config: CONFIG_CMCI_FRANCE,
  pays: paletteFor(CONFIG_CMCI_FRANCE.couleurs),
  c: paletteFor(CONFIG_CMCI_FRANCE.couleurs),
});

export const Theme: React.FC<{ config?: ConfigPays; palette?: Palette; children: React.ReactNode }> = ({ config, palette, children }) => {
  const parent = useContext(Ctx);
  const cfg = config ?? parent.config;
  const pays = config ? paletteFor(config.couleurs) : parent.pays;
  return <Ctx.Provider value={{ config: cfg, pays, c: palette ?? pays }}>{children}</Ctx.Provider>;
};

/** Palette de l'écran en cours. */
export const useC = () => useContext(Ctx).c;
/** Palette du pays (habillage). */
export const usePays = () => useContext(Ctx).pays;
export const useConfig = () => useContext(Ctx).config;
/** Vrai si l'écran est dessiné aux couleurs du pays (en-tête au nom du pays, « propulsé par Shephr »). */
export const useBrande = () => {
  const x = useContext(Ctx);
  return x.c === x.pays;
};

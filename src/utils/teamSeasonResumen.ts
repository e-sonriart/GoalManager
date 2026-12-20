import { Partido, TipoPartido } from '../types';
import { computeStandings, TeamStanding } from './standings';

export type FiltroTipoPartido = 'Total' | TipoPartido;

export const FILTROS_TIPO_PARTIDO: FiltroTipoPartido[] = [
  'Liga',
  'Fase Previa Liga',
  'Torneo',
  'Amistoso',
  'Total'
];

export interface TeamSeasonResumen {
  /** Fila calculada con los partidos finalizados del tipo seleccionado. */
  row: TeamStanding | null;
}

/**
 * Resumen de partidos de la temporada de un equipo, calculado siempre con los
 * datos de la app (nunca con la web oficial de la FFCV).
 * Por defecto muestra solo Liga; se puede filtrar por tipo o ver el total.
 */
export function getTeamSeasonResumen(
  partidos: Partido[],
  nombre: string,
  tipo: FiltroTipoPartido = 'Liga'
): TeamSeasonResumen {
  const clave = (nombre || '').trim().toLowerCase();
  if (!clave) return { row: null };

  const filtrados =
    tipo === 'Total'
      ? partidos
      : partidos.filter(p => (p.tipo ?? 'Liga') === tipo);

  for (const { rows } of computeStandings(filtrados)) {
    const hit = rows.find(r => r.equipo.trim().toLowerCase() === clave);
    if (hit) return { row: hit };
  }

  return { row: null };
}

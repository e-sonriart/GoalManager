import { Partido } from '../types';
import { computeStandings, TeamStanding } from './standings';

export interface TeamSeasonResumen {
  /** Fila de la clasificación local (todos los partidos finalizados). */
  row: TeamStanding | null;
  /** Puntos contando solo partidos de Liga; null si no hay ninguno. */
  ligaPts: number | null;
}

/**
 * Resumen de partidos de la temporada de un equipo, calculado siempre con los
 * datos de la app (nunca con la web oficial de la FFCV).
 * Comparte la misma lógica que usaba la ficha de equipo para que el cuadro del
 * menú principal y el de la plantilla muestren exactamente las mismas cifras.
 */
export function getTeamSeasonResumen(partidos: Partido[], nombre: string): TeamSeasonResumen {
  const clave = (nombre || '').trim().toLowerCase();
  if (!clave) return { row: null, ligaPts: null };

  let row: TeamStanding | null = null;
  for (const { rows } of computeStandings(partidos)) {
    const hit = rows.find(r => r.equipo.trim().toLowerCase() === clave);
    if (hit) {
      row = hit;
      break;
    }
  }

  let ligaPts: number | null = null;
  const liga = partidos.filter(p => (p.tipo ?? 'Liga') === 'Liga');
  for (const { rows } of computeStandings(liga)) {
    const hit = rows.find(r => r.equipo.trim().toLowerCase() === clave);
    if (hit) {
      ligaPts = hit.puntos;
      break;
    }
  }

  return { row, ligaPts };
}

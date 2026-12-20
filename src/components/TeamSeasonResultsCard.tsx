import React, { useMemo, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { Partido } from '../types';
import { FILTROS_TIPO_PARTIDO, FiltroTipoPartido, getTeamSeasonResumen } from '../utils/teamSeasonResumen';

interface TeamSeasonResultsCardProps {
  partidos: Partido[];
  equipo: string;
  temporada?: string;
  /** Si hay más de un equipo, se muestra un selector en la cabecera. */
  equipos?: string[];
  onEquipoChange?: (equipo: string) => void;
  titulo?: string;
  className?: string;
}

/**
 * Cuadro de resultados de la temporada calculado con los partidos guardados en
 * la app. Es el mismo bloque que se muestra al abrir la plantilla de un equipo,
 * extraído para poder mostrarlo también en el menú principal sin depender del
 * scraper de la web oficial.
 */
export const TeamSeasonResultsCard: React.FC<TeamSeasonResultsCardProps> = ({
  partidos,
  equipo,
  temporada,
  equipos,
  onEquipoChange,
  titulo = 'Partidos de esta temporada',
  className = ''
}) => {
  const [tipo, setTipo] = useState<FiltroTipoPartido>('Liga');

  const { row } = useMemo(
    () => getTeamSeasonResumen(partidos, equipo, tipo),
    [partidos, equipo, tipo]
  );

  const conSelector = (equipos?.length || 0) > 1 && Boolean(onEquipoChange);

  return (
    <div className={`bg-gradient-to-r from-gray-950 via-gray-900 to-black text-white rounded-2xl p-4 sm:p-5 border border-gray-800 shadow-lg min-w-0 ${className}`}>
      <div className="flex items-center gap-2 mb-3">
        <BarChart3 className="w-4 h-4 text-orange-400 shrink-0" />
        <h4 className="text-xs font-bold uppercase tracking-wider text-orange-300">
          {titulo}
        </h4>
        <div className="ml-auto flex items-center gap-2 shrink-0">
          {conSelector && (
            <select
              aria-label="Equipo del resumen de resultados"
              value={equipo}
              onChange={e => onEquipoChange?.(e.target.value)}
              className="max-w-[150px] px-2 py-1 bg-white/10 border border-white/20 rounded-lg text-[11px] font-semibold text-white focus:ring-2 focus:ring-orange-500 focus:outline-none"
            >
              {equipos!.map(nombre => (
                <option key={nombre} value={nombre} className="text-gray-900">
                  {nombre}
                </option>
              ))}
            </select>
          )}
          <span className="text-[10px] text-gray-400">{temporada || '2025/2026'}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Calcular:</span>
        <select
          aria-label="Tipo de partidos para el resumen"
          value={tipo}
          onChange={e => setTipo(e.target.value as FiltroTipoPartido)}
          className="px-2 py-1 bg-white/10 border border-white/20 rounded-lg text-[11px] font-semibold text-white focus:ring-2 focus:ring-orange-500 focus:outline-none"
        >
          {FILTROS_TIPO_PARTIDO.map(op => (
            <option key={op} value={op} className="text-gray-900">
              {op === 'Total' ? 'Total (todos)' : op}
            </option>
          ))}
        </select>
        <span className="text-[10px] text-gray-500">
          {tipo === 'Liga' ? 'Solo partidos de Liga (por defecto)' : tipo === 'Total' ? 'Todos los tipos de partido' : `Solo ${tipo.toLowerCase()}`}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {[
          { label: 'Jugados', value: row?.jugados ?? 0, accent: 'text-white' },
          { label: 'Ganados', value: row?.ganados ?? 0, accent: 'text-emerald-400' },
          { label: 'Empatados', value: row?.empatados ?? 0, accent: 'text-amber-400' },
          { label: 'Perdidos', value: row?.perdidos ?? 0, accent: 'text-red-400' }
        ].map(cell => (
          <div
            key={cell.label}
            className="bg-white/5 border border-white/10 rounded-xl px-2 py-3 text-center min-w-0"
          >
            <div className={`text-xl sm:text-2xl font-black font-athletic tabular-nums ${cell.accent}`}>
              {cell.value}
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mt-0.5">
              {cell.label}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-white/10 text-[11px] text-gray-300">
        <span>GF <strong className="text-white">{row?.gf ?? 0}</strong></span>
        <span>GC <strong className="text-white">{row?.gc ?? 0}</strong></span>
        <span>
          DG <strong className="text-white">
            {(row?.dif ?? 0) > 0 ? '+' : ''}{row?.dif ?? 0}
          </strong>
        </span>
        {row && (
          <span title={tipo === 'Liga' ? 'Puntos de Liga' : `Puntos (${tipo})`}>
            Pts <strong className="text-orange-400">{row.puntos}</strong>
          </span>
        )}
        {!row && (
          <span className="text-gray-500 italic">Sin partidos finalizados para este filtro</span>
        )}
      </div>
    </div>
  );
};

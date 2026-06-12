import { Calendar, MapPin, Clock } from 'lucide-react';
import { matches } from '../../data/mockData';
import { useState } from 'react';

export function Fixtures() {
  const [filterGroup, setFilterGroup] = useState<string>('all');
  const [filterPhase, setFilterPhase] = useState<string>('all');

  const groups = ['all', 'A', 'B', 'C', 'D', 'E', 'F'];
  const phases = ['all', 'Group Stage', 'Round of 16', 'Quarter Finals', 'Semi Finals', 'Final'];

  const filteredMatches = matches.filter(match => {
    const groupMatch = filterGroup === 'all' || match.group === filterGroup;
    const phaseMatch = filterPhase === 'all' || match.phase === filterPhase;
    return groupMatch && phaseMatch;
  });

  const getTeamFlag = (teamName: string) => {
    const flagMap: Record<string, string> = {
      'México': '🇲🇽',
      'Argentina': '🇦🇷',
      'Estados Unidos': '🇺🇸',
      'Canadá': '🇨🇦',
      'Brasil': '🇧🇷',
      'Alemania': '🇩🇪',
      'Francia': '🇫🇷',
      'Inglaterra': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
      'España': '🇪🇸',
      'Italia': '🇮🇹',
      'Portugal': '🇵🇹',
      'Uruguay': '🇺🇾'
    };
    return flagMap[teamName] || '🏴';
  };

  return (
    <div>
      <h1 className="text-4xl mb-8 text-gray-800">Fixture del Mundial</h1>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h3 className="font-semibold text-gray-800 mb-4">Filtros</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600 mb-2 block">Grupo</label>
            <select
              value={filterGroup}
              onChange={(e) => setFilterGroup(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003B7A]"
            >
              <option value="all">Todos los grupos</option>
              {groups.slice(1).map(group => (
                <option key={group} value={group}>Grupo {group}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-2 block">Fase</label>
            <select
              value={filterPhase}
              onChange={(e) => setFilterPhase(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003B7A]"
            >
              <option value="all">Todas las fases</option>
              {phases.slice(1).map(phase => (
                <option key={phase} value={phase}>{phase}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredMatches.map(match => (
          <div key={match.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-3 border-b border-gray-100">
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{match.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{match.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{match.city}</span>
                </div>
                <span className="ml-auto bg-[#003B7A] text-white px-3 py-1 rounded-full text-xs">
                  Grupo {match.group}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4 flex-1">
                  <span className="text-5xl">{getTeamFlag(match.homeTeam)}</span>
                  <div className="text-lg font-semibold text-gray-800">{match.homeTeam}</div>
                </div>

                <div className="text-center px-6">
                  <div className="text-3xl font-bold text-[#003B7A]">VS</div>
                  <div className="text-xs text-gray-500 mt-1">{match.phase}</div>
                </div>

                <div className="flex items-center gap-4 flex-1 md:flex-row-reverse">
                  <span className="text-5xl">{getTeamFlag(match.awayTeam)}</span>
                  <div className="text-lg font-semibold text-gray-800 md:text-right">{match.awayTeam}</div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 text-center text-sm text-gray-600">
                <MapPin size={14} className="inline mr-1" />
                {match.stadium}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMatches.length === 0 && (
        <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-600">
          <p>No se encontraron partidos con los filtros seleccionados.</p>
        </div>
      )}
    </div>
  );
}

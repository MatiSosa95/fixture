import { MapPin } from 'lucide-react';
import { matches } from '../../data/mockData';

export function Results() {
  const finishedMatches = matches.filter(m => m.status === 'finished');

  const getTeamFlag = (teamName: string) => {
    const flagMap: Record<string, string> = {
      'Francia': '🇫🇷',
      'Inglaterra': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
      'España': '🇪🇸',
      'Italia': '🇮🇹'
    };
    return flagMap[teamName] || '🏴';
  };

  return (
    <div>
      <h1 className="text-4xl mb-8 text-gray-800">Resultados</h1>

      {finishedMatches.length > 0 ? (
        <div className="space-y-6">
          {finishedMatches.map(match => (
            <div key={match.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-green-50 to-white px-6 py-3 border-b border-gray-100">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{match.date}</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                    Finalizado
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex items-center gap-6 flex-1">
                    <span className="text-6xl">{getTeamFlag(match.homeTeam)}</span>
                    <div>
                      <div className="text-2xl font-semibold text-gray-800">{match.homeTeam}</div>
                      <div className="text-sm text-gray-500 mt-1">Local</div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center gap-6">
                      <div className="text-5xl font-bold text-[#003B7A]">{match.homeScore}</div>
                      <div className="text-2xl text-gray-400">-</div>
                      <div className="text-5xl font-bold text-[#003B7A]">{match.awayScore}</div>
                    </div>
                    <div className="text-sm text-gray-500 mt-2">Grupo {match.group}</div>
                  </div>

                  <div className="flex items-center gap-6 flex-1 md:flex-row-reverse">
                    <span className="text-6xl">{getTeamFlag(match.awayTeam)}</span>
                    <div className="md:text-right">
                      <div className="text-2xl font-semibold text-gray-800">{match.awayTeam}</div>
                      <div className="text-sm text-gray-500 mt-1">Visitante</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="text-center text-gray-600">
                    <MapPin size={16} className="inline mr-2" />
                    {match.stadium}, {match.city}
                  </div>
                </div>

                <div className="mt-6 bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Resumen del partido</h4>
                  <p className="text-gray-700 text-sm">
                    {match.homeScore! > match.awayScore!
                      ? `${match.homeTeam} logró una importante victoria ante ${match.awayTeam} en un partido emocionante.`
                      : match.homeScore === match.awayScore
                      ? `Empate emocionante entre ${match.homeTeam} y ${match.awayTeam} en un partido muy disputado.`
                      : `${match.awayTeam} se llevó los tres puntos en su visita ante ${match.homeTeam}.`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl p-12 text-center text-gray-600">
          <p className="text-lg">Aún no hay resultados disponibles.</p>
          <p className="text-sm mt-2">Los resultados aparecerán aquí una vez que comiencen los partidos.</p>
        </div>
      )}
    </div>
  );
}

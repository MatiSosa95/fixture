import { Calendar, Trophy, Users, Clock } from 'lucide-react';
import { matches } from '../../data/mockData';
import { useEffect, useState } from 'react';

interface HomeProps {
  onNavigate: (section: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const startDate = new Date('2026-06-11T18:00:00');

    const updateCountdown = () => {
      const now = new Date();
      const diff = startDate.getTime() - now.getTime();

      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000)
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const upcomingMatch = matches.find(m => m.status === 'scheduled');
  const lastResult = matches.find(m => m.status === 'finished');
  const featuredMatch = matches[0];

  return (
    <div className="space-y-12">
  <section className="relative text-white overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8">
  <img
    src="/src/assets/epicbanner.jpg"
    alt="FIFA World Cup 2026"
    className="absolute inset-0 w-full h-full object-cover object-[center_10%]"
  />
  <div className="absolute inset-0 bg-black/50"></div>
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent)]"></div>
  </div>
  <div className="relative px-8 py-16 md:py-24 text-center">
    <div className="mb-6 flex justify-center gap-4">
    </div>
    <h1 className="text-4xl md:text-6xl mb-4">Mundial de Fútbol FIFA 2026</h1>
    <p className="text-xl md:text-2xl text-white/90 mb-8">Estados Unidos • México • Canadá </p>
    <button
      onClick={() => onNavigate('fixtures')}
      className="bg-white text-[#003B7A] px-8 py-3 rounded-full font-semibold hover:bg-white/90 transition-colors"
    >
      Ver Fixture
    </button>
  </div>
</section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
       <div className="relative bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
  <img
    src="/src/assets/proximospartidos.jpg"
    alt="Próximo Partido"
    className="absolute inset-0 w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-black/60"></div>
  <div className="relative p-6">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="white">
          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" fill="none"/>
          <polygon points="12,2 14.5,8 21,8 16,12.5 18,19 12,15 6,19 8,12.5 3,8 9.5,8" fill="white"/>
        </svg>
      </div>
      <h3 className="font-semibold text-white">Próximo Partido</h3>
    </div>
    {upcomingMatch && (
      <div className="flex flex-col items-center justify-center space-y-2 text-center">
        <div className="flex items-center gap-1">
          <span className="text-2xl">{upcomingMatch.homeTeam === 'México' ? '' : upcomingMatch.homeTeam === 'Argentina' ? '' : '🏴󠁧󠁢󠁥󠁮󠁧󠁿'}</span>
          <span className="font-semibold text-white text-lg">{upcomingMatch.homeTeam}</span>
        </div>
        <div className="text-white/100 text-sm font-medium">vs</div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{upcomingMatch.awayTeam === 'México' ? '🇲🇽' : upcomingMatch.awayTeam === 'Argentina' ? '' : '🏴󠁧󠁢󠁥󠁮󠁧󠁿'}</span>
          <span className="font-semibold text-white text-lg">{upcomingMatch.awayTeam}</span>
        </div>
        <p className="text-sm text-white/80 pt-2">{upcomingMatch.date} • {upcomingMatch.time}</p>
      </div>
)}
  </div>
</div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Trophy className="text-green-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-800">Último Resultado</h3>
          </div>
          {lastResult && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl mr-2">🇫🇷</span>
                <span className="font-semibold">{lastResult.homeTeam}</span>
                <span className="text-2xl font-bold text-[#003B7A]">{lastResult.homeScore}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl mr-2">🏴󠁧󠁢󠁥󠁮󠁧󠁿</span>
                <span className="font-semibold">{lastResult.awayTeam}</span>
                <span className="text-2xl font-bold text-[#003B7A]">{lastResult.awayScore}</span>
              </div>
              <p className="text-sm text-gray-600 mt-3">{lastResult.stadium}</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Users className="text-purple-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-800">Selecciones</h3>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-[#003B7A]">48</div>
            <p className="text-gray-600 mt-2">Equipos Participantes</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Clock className="text-red-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-800">Cuenta Regresiva</h3>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div>
              <div className="text-2xl font-bold text-[#003B7A]">{countdown.days}</div>
              <div className="text-xs text-gray-600">Días</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#003B7A]">{countdown.hours}</div>
              <div className="text-xs text-gray-600">Horas</div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl mb-6 text-gray-800">Partido Destacado</h2>
        <div className="bg-gradient-to-br from-[#003B7A] to-[#0055A5] text-white rounded-xl p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center flex-1">
              <div className="text-6xl mb-3">{featuredMatch.homeTeam === 'México' ? '🇲🇽' : '🇦🇷'}</div>
              <h3 className="text-2xl font-semibold">{featuredMatch.homeTeam}</h3>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">VS</div>
              <div className="text-sm text-white/80">{featuredMatch.date}</div>
              <div className="text-sm text-white/80">{featuredMatch.time}</div>
              <div className="mt-3 text-sm text-white/90">{featuredMatch.stadium}</div>
            </div>
            <div className="text-center flex-1">
              <div className="text-6xl mb-3">{featuredMatch.awayTeam === 'Argentina' ? '🇦🇷' : '🇲🇽'}</div>
              <h3 className="text-2xl font-semibold">{featuredMatch.awayTeam}</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

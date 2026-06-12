import { MapPin, Users, Calendar, Building } from 'lucide-react';
import { stadiums } from '../../data/mockData';
import { useState } from 'react';

export function Stadiums() {
  const [selectedStadium, setSelectedStadium] = useState<string | null>(null);

  const stadium = selectedStadium ? stadiums.find(s => s.id === selectedStadium) : null;

  if (stadium) {
    return (
      <div>
        <button
          onClick={() => setSelectedStadium(null)}
          className="text-[#003B7A] hover:text-[#0055A5] mb-6"
        >
          ← Volver a estadios
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="h-64 bg-gradient-to-br from-[#003B7A] via-[#0055A5] to-[#00A3E0] flex items-center justify-center">
            <Building size={80} className="text-white opacity-50" />
          </div>

          <div className="p-8">
            <div className="mb-6">
              <h1 className="text-4xl mb-2 text-gray-800">{stadium.name}</h1>
              <div className="flex items-center gap-2 text-xl text-gray-600">
                <MapPin size={20} />
                <span>{stadium.city}, {stadium.country}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Users size={24} className="text-[#003B7A]" />
                  <h3 className="font-semibold text-gray-800">Capacidad</h3>
                </div>
                <p className="text-3xl font-bold text-[#003B7A]">{stadium.capacity.toLocaleString()}</p>
                <p className="text-sm text-gray-600 mt-1">espectadores</p>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar size={24} className="text-green-600" />
                  <h3 className="font-semibold text-gray-800">Inauguración</h3>
                </div>
                <p className="text-3xl font-bold text-green-600">{stadium.yearBuilt}</p>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Trophy className="text-purple-600" size={24} />
                  <h3 className="font-semibold text-gray-800">Partidos</h3>
                </div>
                <p className="text-3xl font-bold text-purple-600">{stadium.matches}</p>
                <p className="text-sm text-gray-600 mt-1">programados</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-3">Información adicional</h3>
              <p className="text-gray-700">
                El {stadium.name} es uno de los estadios más emblemáticos que albergará partidos
                del Mundial FIFA 2026. Con capacidad para {stadium.capacity.toLocaleString()} espectadores,
                será sede de {stadium.matches} encuentros emocionantes durante el torneo.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getCountryFlag = (country: string) => {
    const flags: Record<string, string> = {
      'México': '🇲🇽',
      'Canadá': '🇨🇦',
      'Estados Unidos': '🇺🇸'
    };
    return flags[country] || '🏟️';
  };

  return (
    <div>
      <h1 className="text-4xl mb-8 text-gray-800">Estadios del Mundial 2026</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stadiums.map(stadium => (
          <div
            key={stadium.id}
            onClick={() => setSelectedStadium(stadium.id)}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow cursor-pointer overflow-hidden border border-gray-100"
          >
            <div className="h-48 bg-gradient-to-br from-[#003B7A] via-[#0055A5] to-[#00A3E0] flex items-center justify-center">
              <Building size={60} className="text-white opacity-50" />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{stadium.name}</h3>

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{getCountryFlag(stadium.country)}</span>
                  <span>{stadium.city}, {stadium.country}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Users size={16} />
                  <span>Capacidad: {stadium.capacity.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>Inaugurado en {stadium.yearBuilt}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="inline-flex items-center gap-2 bg-[#003B7A] text-white px-4 py-2 rounded-lg text-sm">
                  <Trophy size={16} />
                  <span>{stadium.matches} partidos programados</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Trophy({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

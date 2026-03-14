import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MapPin, Thermometer, Wind, Eye } from 'lucide-react';

const operations = [
  {
    name: 'OPERATION FROSTLINE',
    subtitle: 'Snow Mountain Base',
    description: 'Snowy military research facility with long-range sniper towers, frozen tunnels, and a critical reactor hallway. Blizzards reduce visibility as the match progresses.',
    palette: 'from-blue-900/80 to-cyan-900/40',
    accent: 'text-cyan-300',
    border: 'border-cyan-400/30',
    features: ['Snowstorm Variant', 'Sniper Towers', 'Frozen Tunnels', 'Reactor Hallway'],
    weather: 'Heavy Snow',
    temp: '-15°C',
    bgColor: 'bg-gradient-to-br from-blue-900/30 to-cyan-900/20',
  },
  {
    name: 'OPERATION BLACK DUNE',
    subtitle: 'Desert City Ruins',
    description: 'Destroyed desert town with tight alleys perfect for SMGs, long-range highways for snipers, and dynamic sandstorms that shift combat tactics mid-match.',
    palette: 'from-orange-900/80 to-yellow-900/40',
    accent: 'text-orange-300',
    border: 'border-orange-400/30',
    features: ['Sandstorm FX', 'Tight Alleys', 'Highway Lanes', 'Collapsed Mall'],
    weather: 'Sandstorm',
    temp: '47°C',
    bgColor: 'bg-gradient-to-br from-orange-900/30 to-yellow-900/20',
  },
  {
    name: 'OPERATION IRON WOLF',
    subtitle: 'Mountain Radio Station',
    description: 'Mountain pass with a strategic radio station, foggy pathways creating tense encounters, and elevation-based tactical advantages throughout the map.',
    palette: 'from-gray-800/80 to-green-900/40',
    accent: 'text-green-300',
    border: 'border-green-400/30',
    features: ['Heavy Fog', 'Radio Station', 'Mountain Pass', 'Elevation Zones'],
    weather: 'Dense Fog',
    temp: '8°C',
    bgColor: 'bg-gradient-to-br from-gray-800/30 to-green-900/20',
  },
  {
    name: 'OPERATION EMBER RAIN',
    subtitle: 'City On Fire',
    description: 'An urban warzone engulfed in flames with emergency sirens, falling debris, fire embers filling the sky, and intense close-to-mid range combat scenarios.',
    palette: 'from-red-900/80 to-orange-900/40',
    accent: 'text-red-300',
    border: 'border-red-400/30',
    features: ['Fire Embers', 'Emergency Sirens', 'Falling Debris', 'Urban Warfare'],
    weather: 'Firestorm',
    temp: '38°C',
    bgColor: 'bg-gradient-to-br from-red-900/30 to-orange-900/20',
  },
  {
    name: 'OPERATION SANDSTRIKE',
    subtitle: 'Coastline Military Port',
    description: 'A coastal military port with collapsing structures, cargo ships, crane lines for snipers, and warehouse close-combat zones creating diverse tactical opportunities.',
    palette: 'from-slate-800/80 to-blue-900/40',
    accent: 'text-blue-300',
    border: 'border-blue-400/30',
    features: ['Cargo Ships', 'Crane Sniping', 'Warehouses', 'Coastal Weather'],
    weather: 'Overcast',
    temp: '22°C',
    bgColor: 'bg-gradient-to-br from-slate-800/30 to-blue-900/20',
  },
];

export default function Operations() {
  const { ref, isVisible } = useScrollAnimation();
  const [active, setActive] = useState(0);
  const op = operations[active];

  return (
    <section id="operations" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-aegis-dark via-aegis-navy/40 to-aegis-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-cyan/20 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-aegis-cyan text-sm font-medium tracking-widest">BATTLEFIELDS</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-wide">
            COMBAT <span className="text-aegis-red">OPERATIONS</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-px bg-aegis-cyan/30" />
            <div className="w-2 h-2 bg-aegis-cyan rounded-full" />
            <div className="w-12 h-px bg-aegis-cyan/30" />
          </div>
          <p className="mt-6 text-aegis-light/70 max-w-2xl mx-auto">
            Each Operation is a fully crafted battlefield with unique themes, dynamic weather,
            tactical combat lanes, and cinematic identity.
          </p>
        </div>

        {/* Operation tabs */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {operations.map((o, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-4 py-2 text-xs sm:text-sm font-heading font-bold tracking-wider rounded transition-all duration-300 ${
                active === i
                  ? 'bg-aegis-red text-white shadow-lg shadow-aegis-red/20'
                  : 'bg-aegis-steel/30 text-aegis-light/60 hover:text-white hover:bg-aegis-steel/50'
              }`}
            >
              {o.name.replace('OPERATION ', '')}
            </button>
          ))}
        </div>

        {/* Active operation display */}
        <div className={`rounded-xl border ${op.border} ${op.bgColor} overflow-hidden transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left - Info */}
              <div>
                <span className={`text-sm font-medium tracking-widest ${op.accent}`}>
                  {op.subtitle.toUpperCase()}
                </span>
                <h3 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-white tracking-wider">
                  {op.name}
                </h3>
                <p className="mt-4 text-aegis-light/70 leading-relaxed">
                  {op.description}
                </p>

                {/* Weather stats */}
                <div className="flex items-center gap-6 mt-6">
                  <div className="flex items-center gap-2">
                    <Wind className={`w-4 h-4 ${op.accent}`} />
                    <span className="text-sm text-aegis-light/60">{op.weather}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className={`w-4 h-4 ${op.accent}`} />
                    <span className="text-sm text-aegis-light/60">{op.temp}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className={`w-4 h-4 ${op.accent}`} />
                    <span className="text-sm text-aegis-light/60">Classified</span>
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {op.features.map((f) => (
                    <div key={f} className="flex items-center gap-2">
                      <Eye className={`w-3 h-3 ${op.accent}`} />
                      <span className="text-sm text-aegis-light/60">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right - Visual */}
              <div className={`relative rounded-lg overflow-hidden bg-gradient-to-br ${op.palette} aspect-video flex items-center justify-center`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {/* Grid overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '30px 30px',
                  }}
                />
                <div className="relative text-center">
                  <div className="text-6xl sm:text-7xl font-heading font-bold text-white/10 tracking-widest">
                    {op.name.split(' ')[1]}
                  </div>
                  <div className={`text-sm font-medium tracking-widest ${op.accent} mt-2`}>
                    TACTICAL MAP
                  </div>
                </div>
                {/* Corner brackets */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l border-t border-white/20" />
                <div className="absolute top-4 right-4 w-6 h-6 border-r border-t border-white/20" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l border-b border-white/20" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r border-b border-white/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

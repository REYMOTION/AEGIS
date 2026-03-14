import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Trophy, Users, Swords, Target, Gamepad2, Settings } from 'lucide-react';

const modes = [
  {
    icon: Trophy,
    name: 'RANKED MODE',
    players: '50 Players',
    desc: 'The main competitive mode with Bronze to Master ranking, skill-based matchmaking, and full esports-grade systems. Every kill, every placement matters.',
    features: ['Ranked Points System', 'SBMM', '5 Division Tiers', 'Season Rewards'],
    accent: 'aegis-gold',
    borderColor: 'border-yellow-500/20 hover:border-yellow-500/40',
    iconBg: 'bg-yellow-500/10',
    iconColor: 'text-yellow-400',
  },
  {
    icon: Users,
    name: 'MIXED MODE',
    players: 'Players + AI',
    desc: 'Hybrid battles combining human players with advanced tactical AI bots. AI difficulty scales with your skill — perfect for fast matches and beginners.',
    features: ['Auto-Fill AI', 'Adaptive Difficulty', 'Low Queue Time', 'Tactical Bots'],
    accent: 'aegis-cyan',
    borderColor: 'border-cyan-500/20 hover:border-cyan-500/40',
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-400',
  },
  {
    icon: Swords,
    name: 'CLASH SQUAD',
    players: '4v4',
    desc: 'Fast-paced round-based competitive mode. Best of 7 rounds with a buy system at the start of each round. Small tactical arenas designed for esports.',
    features: ['Round-Based', 'Buy System', 'No Respawn', 'Esports Ready'],
    accent: 'aegis-red',
    borderColor: 'border-red-500/20 hover:border-red-500/40',
    iconBg: 'bg-red-500/10',
    iconColor: 'text-red-400',
  },
  {
    icon: Target,
    name: 'CLASSIC / SQUAD',
    players: 'Solo / Squad',
    desc: 'The traditional FPS experience with standard objectives, customizable loadouts, and multiple sub-modes for solo warriors and team players alike.',
    features: ['Solo & Squad', 'Full Loadouts', 'Standard Objectives', 'Respawn Modes'],
    accent: 'green',
    borderColor: 'border-green-500/20 hover:border-green-500/40',
    iconBg: 'bg-green-500/10',
    iconColor: 'text-green-400',
  },
  {
    icon: Gamepad2,
    name: 'TRAINING GROUNDS',
    players: 'Practice',
    desc: 'Master every weapon, practice recoil patterns, and experiment with loadouts. Features weapon testing, moving targets, sniper lanes, and damage displays.',
    features: ['Recoil Practice', 'Moving Targets', 'Sniper Lanes', 'Loadout Testing'],
    accent: 'purple',
    borderColor: 'border-purple-500/20 hover:border-purple-500/40',
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-400',
  },
  {
    icon: Settings,
    name: 'CUSTOM ROOMS',
    players: 'Custom',
    desc: 'Create matches with complete control — player count, AI toggle, map selection, time of day, friendly fire, speed multipliers, and more.',
    features: ['Full Control', 'Tournament Ready', 'Spectator Slots', 'Password Protected'],
    accent: 'orange',
    borderColor: 'border-orange-500/20 hover:border-orange-500/40',
    iconBg: 'bg-orange-500/10',
    iconColor: 'text-orange-400',
  },
];

export default function GameModes() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="modes" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-aegis-dark via-aegis-navy/30 to-aegis-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-cyan/20 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-aegis-cyan text-sm font-medium tracking-widest">MULTIPLAYER</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-wide">
            GAME <span className="text-aegis-red">MODES</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-px bg-aegis-cyan/30" />
            <div className="w-2 h-2 bg-aegis-cyan rounded-full" />
            <div className="w-12 h-px bg-aegis-cyan/30" />
          </div>
          <p className="mt-6 text-aegis-light/70 max-w-2xl mx-auto">
            From intense ranked competition to casual custom rooms — AEGIS has a mode for every player.
          </p>
        </div>

        {/* Modes grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modes.map((mode, i) => {
            const Icon = mode.icon;
            return (
              <div
                key={mode.name}
                className={`group relative rounded-xl border ${mode.borderColor} bg-aegis-steel/10 backdrop-blur-sm p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${150 + i * 100}ms` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${mode.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${mode.iconColor}`} />
                  </div>
                  <span className="px-2 py-1 text-xs font-bold tracking-wider text-aegis-light/40 bg-aegis-dark/60 rounded">
                    {mode.players}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-white tracking-wider mb-2">
                  {mode.name}
                </h3>
                <p className="text-aegis-light/50 text-sm leading-relaxed mb-4">
                  {mode.desc}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2">
                  {mode.features.map((f) => (
                    <div key={f} className="flex items-center gap-1.5">
                      <div className={`w-1 h-1 rounded-full ${mode.iconColor}`} />
                      <span className="text-xs text-aegis-light/40">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

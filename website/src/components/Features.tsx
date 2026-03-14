import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Shield, Users, Brain, Tv, Gamepad2, Target, Swords, Eye } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'REALISTIC GUNPLAY',
    desc: 'Dynamic recoil patterns, bullet penetration, ADS mechanics, and cinematic weapon handling that rivals top AAA titles.',
  },
  {
    icon: Shield,
    title: 'HYPERSECURE ANTI-CHEAT',
    desc: '7-layer detection system combining server validation, behavioral AI, machine learning, and full bodycam evidence.',
  },
  {
    icon: Brain,
    title: 'ADAPTIVE AI BOTS',
    desc: 'Intelligent AI soldiers that flank, coordinate, use grenades strategically, and adapt to your playstyle in real-time.',
  },
  {
    icon: Tv,
    title: 'AUTO HIGHLIGHTS',
    desc: 'A.R.H.S automatically records, edits, and publishes your best moments to YouTube, TikTok, and Instagram.',
  },
  {
    icon: Users,
    title: '50-PLAYER RANKED',
    desc: 'Competitive ranked mode with Bronze to Master tiers, skill-based matchmaking, and full esports infrastructure.',
  },
  {
    icon: Gamepad2,
    title: 'MULTIPLE MODES',
    desc: 'Ranked, Mixed, Clash Squad 4v4, Classic, Custom Rooms, and Training Grounds — something for every player.',
  },
  {
    icon: Swords,
    title: 'DEEP CUSTOMIZATION',
    desc: '5-slot weapon attachment system, 50 weapon levels, mastery challenges, and hundreds of cosmetic options.',
  },
  {
    icon: Eye,
    title: 'SPECTATOR SYSTEM',
    desc: 'Free camera, follow player, input visualization, and slow motion — perfect for esports and content creation.',
  },
];

export default function Features() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="features" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-aegis-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-red/20 to-transparent" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,212,255,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-aegis-red text-sm font-medium tracking-widest">GAME FEATURES</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-wide">
            BUILT FOR <span className="text-aegis-cyan">DOMINANCE</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-px bg-aegis-red/30" />
            <div className="w-2 h-2 bg-aegis-red rounded-full" />
            <div className="w-12 h-px bg-aegis-red/30" />
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`group relative p-6 rounded-lg bg-gradient-to-b from-aegis-steel/30 to-aegis-navy/20 border border-aegis-steel/30 hover:border-aegis-cyan/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-aegis-cyan/5 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${100 + i * 100}ms` }}
              >
                {/* Top line accent */}
                <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-aegis-cyan/0 group-hover:via-aegis-cyan/40 to-transparent transition-all duration-500" />

                <div className="w-10 h-10 rounded bg-aegis-cyan/10 flex items-center justify-center mb-4 group-hover:bg-aegis-cyan/20 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-aegis-cyan" />
                </div>
                <h3 className="text-white font-heading font-bold text-base tracking-wider mb-2">
                  {feat.title}
                </h3>
                <p className="text-aegis-light/50 text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

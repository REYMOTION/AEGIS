import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Video, Scissors, Music, Upload, TrendingUp, Play, Camera, Sparkles } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Camera,
    title: 'BODYCAM RECORDING',
    desc: 'Every player and bot is recorded via bodycam POV at 1080p/60FPS with time-coded events, UI overlays, and full audio capture.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'HIGHLIGHT DETECTION',
    desc: 'AI analyzes multi-kills, headshots, clutches, sniper shots, grenade kills, and dramatic low-HP wins using score probability algorithms.',
  },
  {
    step: '03',
    icon: Scissors,
    title: 'AUTOMATIC EDITING',
    desc: 'Internal compositing engine applies auto-cuts, slow motion, color correction, black bars, transitions, and dynamic sound mixing.',
  },
  {
    step: '04',
    icon: Music,
    title: 'SOUNDTRACK SYNC',
    desc: 'Dynamically selects cinematic, EDM, or tactical tracks based on highlight type. Volume, sync, and cut timing adjust automatically.',
  },
  {
    step: '05',
    icon: TrendingUp,
    title: 'TREND ANALYSIS',
    desc: 'AI scans TikTok trends, viral editing patterns, popular transitions, and meme templates to create clips optimized for going viral.',
  },
  {
    step: '06',
    icon: Upload,
    title: 'AUTO PUBLISH',
    desc: 'Finished videos are uploaded automatically to YouTube, TikTok, Instagram Reels, X, and the game website with generated titles and hashtags.',
  },
];

const highlightTypes = [
  { name: 'Standard Highlights', desc: 'Quick cuts of best kills' },
  { name: 'Cinematic Highlights', desc: 'Smooth camera, slow motion, dramatic music' },
  { name: 'Sniper Montages', desc: 'Long-distance shots, slow zooms, echoes' },
  { name: 'Tactical Team Plays', desc: 'Clutches, squad wipes, coordinated attacks' },
  { name: 'Funny Moments', desc: 'Accidental explosions, ragdoll physics' },
  { name: 'Full Match Videos', desc: '3-10 minute edited match compilation' },
];

export default function ARHS() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="arhs" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-aegis-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-red/20 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-aegis-cyan/3 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-aegis-red/3 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-aegis-cyan text-sm font-medium tracking-widest">GROUNDBREAKING TECHNOLOGY</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-wide">
            A.R.H.S
          </h2>
          <p className="mt-2 text-xl font-heading text-aegis-cyan/80 tracking-wider">
            Automated Replay & Highlights System
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-px bg-aegis-cyan/30" />
            <Video className="w-4 h-4 text-aegis-cyan" />
            <div className="w-12 h-px bg-aegis-cyan/30" />
          </div>
          <p className="mt-6 text-aegis-light/70 max-w-2xl mx-auto">
            The first FPS with a fully automated AI-driven content creation engine.
            Every match becomes a professional production — automatically.
          </p>
        </div>

        {/* Pipeline steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className={`group relative rounded-lg border border-aegis-steel/30 bg-gradient-to-b from-aegis-steel/20 to-transparent p-6 hover:border-aegis-cyan/30 transition-all duration-500 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 100}ms` }}
              >
                {/* Step number */}
                <div className="absolute top-4 right-4 text-3xl font-heading font-bold text-aegis-steel/20">
                  {s.step}
                </div>

                <div className="w-10 h-10 rounded bg-aegis-cyan/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-aegis-cyan" />
                </div>
                <h3 className="text-white font-heading font-bold tracking-wider mb-2">
                  {s.title}
                </h3>
                <p className="text-aegis-light/50 text-sm leading-relaxed">
                  {s.desc}
                </p>

                {/* Connector line */}
                {i < steps.length - 1 && i % 3 !== 2 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-aegis-cyan/20" />
                )}
              </div>
            );
          })}
        </div>

        {/* Highlight types */}
        <div className={`rounded-xl border border-aegis-steel/30 bg-aegis-steel/10 p-8 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-6">
            <Play className="w-5 h-5 text-aegis-red" />
            <h3 className="text-xl font-heading font-bold text-white tracking-wider">
              HIGHLIGHT TYPES
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {highlightTypes.map((h) => (
              <div
                key={h.name}
                className="flex items-start gap-3 p-3 rounded-lg bg-aegis-dark/40 border border-aegis-steel/20"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-aegis-cyan mt-1.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white">{h.name}</div>
                  <div className="text-xs text-aegis-light/40 mt-0.5">{h.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

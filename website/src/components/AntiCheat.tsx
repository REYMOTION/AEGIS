import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Shield, Lock, Eye, Cpu, Fingerprint, Camera, AlertTriangle } from 'lucide-react';

const layers = [
  {
    num: '01',
    icon: Lock,
    title: 'Server Authoritative Validation',
    desc: 'Server validates movement speed, fire rate, recoil, ammo count, damage output, and bullet direction.',
  },
  {
    num: '02',
    icon: Eye,
    title: 'Aimbot Detection',
    desc: 'Vector analysis detects perfect tracking, instant snapping, impossible reaction times, and recoil-free aiming.',
  },
  {
    num: '03',
    icon: AlertTriangle,
    title: 'Wallhack Detection',
    desc: 'Compares line of sight with input direction to detect tracking through walls and pre-aiming unseen targets.',
  },
  {
    num: '04',
    icon: Fingerprint,
    title: 'Speed & Movement Hacks',
    desc: 'Detects super sprint, no-clip, teleportation, bunny-hop scripts, and artificial acceleration patterns.',
  },
  {
    num: '05',
    icon: Cpu,
    title: 'Memory & Injection Protection',
    desc: 'Monitors memory injection, DLL hooks, external cheat processes, overlay hacks, and debugger attachments.',
  },
  {
    num: '06',
    icon: Camera,
    title: 'Bodycam Verification',
    desc: 'Every player recorded in 1080p+. Anti-cheat bookmarks suspicious moments. Video evidence stored for appeals.',
  },
];

const banTypes = [
  { severity: 'SOFT FLAG', color: 'bg-yellow-500', desc: 'Minor suspicion recorded' },
  { severity: 'MATCH KICK', color: 'bg-orange-500', desc: 'Removed without penalty' },
  { severity: 'TEMP BAN', color: 'bg-red-400', desc: '1-30 day suspension' },
  { severity: 'PERMANENT', color: 'bg-red-600', desc: 'Account terminated' },
  { severity: 'HARDWARE BAN', color: 'bg-red-800', desc: 'Device permanently blocked' },
];

export default function AntiCheat() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="anticheat" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-aegis-dark via-aegis-navy/30 to-aegis-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-cyan/20 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-aegis-red text-sm font-medium tracking-widest">SECURITY</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-wide">
            HYPER<span className="text-aegis-red">SECURE</span>
          </h2>
          <p className="mt-2 text-lg font-heading text-aegis-light/60 tracking-wider">
            Anti-Cheat System — H.A.C.S.
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-px bg-aegis-red/30" />
            <Shield className="w-4 h-4 text-aegis-red" />
            <div className="w-12 h-px bg-aegis-red/30" />
          </div>
          <p className="mt-6 text-aegis-light/70 max-w-2xl mx-auto">
            A multi-layered, military-grade security framework combining real-time detection,
            AI-powered analysis, and full bodycam evidence. Cheating is impossible.
          </p>
        </div>

        {/* Detection layers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {layers.map((layer, i) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.num}
                className={`group relative rounded-lg border border-aegis-red/10 bg-aegis-steel/10 p-6 hover:border-aegis-red/30 transition-all duration-500 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 100}ms` }}
              >
                <div className="absolute top-4 right-4 text-2xl font-heading font-bold text-aegis-red/10">
                  L{layer.num}
                </div>
                <div className="w-10 h-10 rounded bg-aegis-red/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-aegis-red" />
                </div>
                <h3 className="text-white font-heading font-bold text-sm tracking-wider mb-2">
                  {layer.title.toUpperCase()}
                </h3>
                <p className="text-aegis-light/50 text-sm leading-relaxed">
                  {layer.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Ban severity + ML layer */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ML Detection */}
          <div className={`rounded-xl border border-aegis-cyan/20 bg-aegis-steel/10 p-8 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center gap-3 mb-4">
              <Cpu className="w-5 h-5 text-aegis-cyan" />
              <h3 className="text-lg font-heading font-bold text-white tracking-wider">
                LAYER 07 — MACHINE LEARNING
              </h3>
            </div>
            <p className="text-aegis-light/60 text-sm leading-relaxed mb-4">
              A constantly evolving ML model trained on millions of data points evaluates:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Accuracy patterns',
                'Reaction time evolution',
                'Movement correlation',
                'Hit distribution',
                'Weapon consistency',
                'Non-human behavior',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-aegis-light/50">
                  <div className="w-1 h-1 rounded-full bg-aegis-cyan" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Ban severity levels */}
          <div className={`rounded-xl border border-aegis-red/20 bg-aegis-steel/10 p-8 transition-all duration-700 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-aegis-red" />
              <h3 className="text-lg font-heading font-bold text-white tracking-wider">
                BAN SEVERITY LEVELS
              </h3>
            </div>
            <div className="space-y-3">
              {banTypes.map((ban) => (
                <div key={ban.severity} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${ban.color}`} />
                  <span className="text-sm font-heading font-bold text-white tracking-wider w-32">
                    {ban.severity}
                  </span>
                  <span className="text-sm text-aegis-light/40">{ban.desc}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded bg-aegis-dark/60 border border-aegis-red/10">
              <p className="text-xs text-aegis-light/40 italic">
                Players can submit appeals with bodycam evidence. Fair review guaranteed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

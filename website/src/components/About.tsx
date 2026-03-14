import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Crosshair, Video, Brain, TrendingUp } from 'lucide-react';

const concepts = [
  {
    icon: Crosshair,
    title: 'REALISTIC COMBAT',
    desc: 'Cinematic gunplay with true recoil behavior, AAA animations, and full bodycam recording for every player.',
    color: 'text-aegis-red',
    border: 'border-aegis-red/20 hover:border-aegis-red/50',
    glow: 'group-hover:shadow-aegis-red/10',
  },
  {
    icon: Video,
    title: 'A.R.H.S ENGINE',
    desc: 'Every match is automatically recorded, edited, and published as cinematic highlights across all platforms.',
    color: 'text-aegis-cyan',
    border: 'border-aegis-cyan/20 hover:border-aegis-cyan/50',
    glow: 'group-hover:shadow-aegis-cyan/10',
  },
  {
    icon: Brain,
    title: 'INTELLIGENT AI',
    desc: 'Adaptive AI bots that think like real soldiers — flanking, coordinating, retreating, and pushing strategically.',
    color: 'text-aegis-gold',
    border: 'border-aegis-gold/20 hover:border-aegis-gold/50',
    glow: 'group-hover:shadow-aegis-gold/10',
  },
  {
    icon: TrendingUp,
    title: 'ENDLESS CONTENT',
    desc: 'Every match produces YouTube videos, TikTok clips, and viral edits — growing the community 24/7.',
    color: 'text-green-400',
    border: 'border-green-400/20 hover:border-green-400/50',
    glow: 'group-hover:shadow-green-400/10',
  },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-aegis-dark via-aegis-navy/50 to-aegis-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-cyan/20 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-aegis-cyan text-sm font-medium tracking-widest">CORE CONCEPT</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-wide">
            MORE THAN A <span className="text-aegis-red">SHOOTER</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-px bg-aegis-cyan/30" />
            <div className="w-2 h-2 bg-aegis-cyan rounded-full" />
            <div className="w-12 h-px bg-aegis-cyan/30" />
          </div>
          <p className="mt-6 text-aegis-light/70 max-w-2xl mx-auto text-lg leading-relaxed">
            AEGIS is a fusion of <span className="text-white font-medium">FPS + Social Media + AI Studio</span>.
            Every player becomes a content creator automatically — even beginners.
          </p>
        </div>

        {/* Concept cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {concepts.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group relative p-6 rounded-lg border ${item.border} bg-aegis-steel/20 backdrop-blur-sm transition-all duration-500 hover:shadow-xl ${item.glow} hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
              >
                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-8 h-8 border-t border-r ${item.border} rounded-tr-lg`} />

                <div className={`w-12 h-12 rounded-lg bg-aegis-dark/80 flex items-center justify-center mb-4 ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-heading font-bold text-lg tracking-wider mb-3">
                  {item.title}
                </h3>
                <p className="text-aegis-light/60 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom quote */}
        <div className={`mt-16 text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <blockquote className="text-xl sm:text-2xl font-heading text-aegis-light/40 italic">
            "This is not just a shooter. It is a <span className="text-aegis-cyan">self-generating ecosystem</span>."
          </blockquote>
        </div>
      </div>
    </section>
  );
}

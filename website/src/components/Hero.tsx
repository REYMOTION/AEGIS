import { useEffect, useState } from 'react';
import { ChevronDown, Crosshair, Zap, Shield } from 'lucide-react';

function Particle({ delay, left, size }: { delay: number; left: number; size: number }) {
  return (
    <div
      className="absolute rounded-full bg-aegis-cyan/20"
      style={{
        width: size,
        height: size,
        left: `${left}%`,
        bottom: '-10px',
        animation: `particleRise ${8 + Math.random() * 4}s linear ${delay}s infinite`,
      }}
    />
  );
}

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const particles = Array.from({ length: 30 }, () => ({
    delay: Math.random() * 8,
    left: Math.random() * 100,
    size: 2 + Math.random() * 4,
  }));

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-aegis-navy via-aegis-dark to-aegis-dark" />
      
      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-aegis-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-aegis-red/5 rounded-full blur-3xl" />

      {/* Particles */}
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      {/* Scan line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-cyan/40 to-transparent"
          style={{ animation: 'scanLine 4s linear infinite' }}
        />
      </div>

      {/* Corner decorations */}
      <div className="absolute top-20 left-6 w-16 h-16 border-l-2 border-t-2 border-aegis-cyan/20" />
      <div className="absolute top-20 right-6 w-16 h-16 border-r-2 border-t-2 border-aegis-cyan/20" />
      <div className="absolute bottom-20 left-6 w-16 h-16 border-l-2 border-b-2 border-aegis-cyan/20" />
      <div className="absolute bottom-20 right-6 w-16 h-16 border-r-2 border-b-2 border-aegis-cyan/20" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Top badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-aegis-cyan/30 bg-aegis-cyan/5 mb-8 transition-all duration-1000 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Zap className="w-4 h-4 text-aegis-cyan" />
          <span className="text-aegis-cyan text-sm font-medium tracking-wider">
            NEXT-GENERATION TACTICAL FPS
          </span>
        </div>

        {/* Title */}
        <h1
          className={`transition-all duration-1000 delay-200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-bold tracking-widest text-white leading-none">
            A E G I S
          </span>
          <span className="block mt-4 text-lg sm:text-xl md:text-2xl font-light tracking-widest text-aegis-light">
            TACTICAL COMBAT REDEFINED
          </span>
        </h1>

        {/* Divider */}
        <div
          className={`flex items-center justify-center gap-4 my-8 transition-all duration-1000 delay-400 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-aegis-cyan/50" />
          <Crosshair className="w-5 h-5 text-aegis-red" />
          <div className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-aegis-cyan/50" />
        </div>

        {/* Description */}
        <p
          className={`text-base sm:text-lg text-aegis-light/80 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Experience the most powerful tactical FPS ever built. Realistic combat,
          AI-driven highlights, and a self-growing content ecosystem that turns
          every match into cinematic content.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 transition-all duration-1000 delay-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a
            href="#features"
            className="group relative px-8 py-4 bg-aegis-red hover:bg-aegis-redlight text-white font-bold tracking-widest text-sm rounded overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-aegis-red/30"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              EXPLORE THE GAME
            </span>
          </a>
          <a
            href="#operations"
            className="px-8 py-4 border border-aegis-cyan/30 hover:border-aegis-cyan text-aegis-cyan hover:bg-aegis-cyan/5 font-bold tracking-widest text-sm rounded transition-all duration-300"
          >
            VIEW OPERATIONS
          </a>
        </div>

        {/* Stats row */}
        <div
          className={`grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto transition-all duration-1000 delay-1000 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-heading font-bold text-white">50+</div>
            <div className="text-xs text-aegis-light/60 tracking-wider mt-1">PLAYERS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-heading font-bold text-aegis-cyan">5</div>
            <div className="text-xs text-aegis-light/60 tracking-wider mt-1">OPERATIONS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-heading font-bold text-aegis-red">20+</div>
            <div className="text-xs text-aegis-light/60 tracking-wider mt-1">WEAPONS</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-aegis-light/40 tracking-widest">SCROLL</span>
        <ChevronDown className="w-5 h-5 text-aegis-cyan/40" />
      </div>

      <style>{`
        @keyframes particleRise {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.2; }
          100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
        }
      `}</style>
    </section>
  );
}

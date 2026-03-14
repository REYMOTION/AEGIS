import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Crosshair } from 'lucide-react';

interface WeaponCategory {
  name: string;
  tag: string;
  weapons: {
    name: string;
    type: string;
    damage: number;
    range: number;
    fireRate: number;
    accuracy: number;
  }[];
}

const categories: WeaponCategory[] = [
  {
    name: 'ASSAULT RIFLES',
    tag: 'AR',
    weapons: [
      { name: 'M4A1', type: 'Assault Rifle', damage: 72, range: 78, fireRate: 80, accuracy: 75 },
      { name: 'AK-103', type: 'Assault Rifle', damage: 80, range: 70, fireRate: 68, accuracy: 65 },
      { name: 'SCAR-L', type: 'Assault Rifle', damage: 75, range: 82, fireRate: 72, accuracy: 78 },
      { name: 'G36C', type: 'Assault Rifle', damage: 70, range: 75, fireRate: 78, accuracy: 80 },
    ],
  },
  {
    name: 'SUBMACHINE GUNS',
    tag: 'SMG',
    weapons: [
      { name: 'MP5', type: 'SMG', damage: 55, range: 45, fireRate: 90, accuracy: 70 },
      { name: 'Vector .45', type: 'SMG', damage: 60, range: 35, fireRate: 95, accuracy: 60 },
      { name: 'UMP45', type: 'SMG', damage: 62, range: 50, fireRate: 75, accuracy: 72 },
      { name: 'MP7', type: 'SMG', damage: 52, range: 42, fireRate: 92, accuracy: 68 },
    ],
  },
  {
    name: 'SNIPER RIFLES',
    tag: 'SNIPER',
    weapons: [
      { name: 'AWM', type: 'Sniper', damage: 98, range: 100, fireRate: 20, accuracy: 95 },
      { name: 'M82', type: 'Anti-Material', damage: 100, range: 95, fireRate: 15, accuracy: 90 },
      { name: 'SVD Dragunov', type: 'DMR', damage: 82, range: 88, fireRate: 45, accuracy: 85 },
    ],
  },
  {
    name: 'SHOTGUNS',
    tag: 'SG',
    weapons: [
      { name: 'M870', type: 'Pump', damage: 95, range: 20, fireRate: 30, accuracy: 40 },
      { name: 'SPAS-12', type: 'Semi-Auto', damage: 88, range: 25, fireRate: 45, accuracy: 38 },
      { name: 'Origin-12', type: 'Full-Auto', damage: 72, range: 22, fireRate: 65, accuracy: 35 },
    ],
  },
  {
    name: 'LIGHT MACHINE GUNS',
    tag: 'LMG',
    weapons: [
      { name: 'M249', type: 'LMG', damage: 78, range: 72, fireRate: 85, accuracy: 45 },
      { name: 'PKM', type: 'LMG', damage: 85, range: 68, fireRate: 70, accuracy: 42 },
      { name: 'MG42', type: 'LMG', damage: 82, range: 65, fireRate: 95, accuracy: 38 },
    ],
  },
];

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-aegis-light/40 w-16 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-aegis-dark/60 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs text-aegis-light/60 w-8 text-right">{value}</span>
    </div>
  );
}

export default function Weapons() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeCat, setActiveCat] = useState(0);
  const [activeWeapon, setActiveWeapon] = useState(0);
  const cat = categories[activeCat];
  const weapon = cat.weapons[activeWeapon];

  return (
    <section id="weapons" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-aegis-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-red/20 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-aegis-red text-sm font-medium tracking-widest">ARSENAL</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-wide">
            WEAPONS <span className="text-aegis-cyan">DATABASE</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-px bg-aegis-red/30" />
            <Crosshair className="w-4 h-4 text-aegis-red" />
            <div className="w-12 h-px bg-aegis-red/30" />
          </div>
        </div>

        {/* Category tabs */}
        <div className={`flex flex-wrap justify-center gap-2 mb-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {categories.map((c, i) => (
            <button
              key={c.tag}
              onClick={() => { setActiveCat(i); setActiveWeapon(0); }}
              className={`px-4 py-2 text-xs font-heading font-bold tracking-wider rounded transition-all duration-300 ${
                activeCat === i
                  ? 'bg-aegis-cyan/20 text-aegis-cyan border border-aegis-cyan/40'
                  : 'bg-aegis-steel/20 text-aegis-light/50 border border-aegis-steel/30 hover:text-white'
              }`}
            >
              {c.tag}
            </button>
          ))}
        </div>

        {/* Weapon display */}
        <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Weapon list */}
          <div className="space-y-2">
            {cat.weapons.map((w, i) => (
              <button
                key={w.name}
                onClick={() => setActiveWeapon(i)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-all duration-300 ${
                  activeWeapon === i
                    ? 'bg-aegis-steel/40 border-aegis-cyan/30 text-white'
                    : 'bg-aegis-steel/10 border-aegis-steel/20 text-aegis-light/60 hover:text-white hover:bg-aegis-steel/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold tracking-wider">{w.name}</span>
                  <span className="text-xs text-aegis-light/40">{w.type}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Weapon preview */}
          <div className="lg:col-span-2 rounded-xl border border-aegis-steel/30 bg-gradient-to-br from-aegis-steel/20 to-aegis-navy/20 p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-3xl font-heading font-bold text-white tracking-wider">
                  {weapon.name}
                </h3>
                <span className="text-sm text-aegis-cyan tracking-wider">{weapon.type}</span>
              </div>
              <span className="px-3 py-1 text-xs font-bold tracking-wider bg-aegis-red/20 text-aegis-red border border-aegis-red/30 rounded">
                {cat.tag}
              </span>
            </div>

            {/* Weapon visual */}
            <div className="relative rounded-lg bg-aegis-dark/60 border border-aegis-steel/20 aspect-video mb-8 flex items-center justify-center overflow-hidden">
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(0,212,255,0.2) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0,212,255,0.2) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px',
                }}
              />
              <div className="text-center">
                <Crosshair className="w-16 h-16 text-aegis-cyan/20 mx-auto mb-2" />
                <span className="text-5xl font-heading font-bold text-white/5 tracking-widest">
                  {weapon.name}
                </span>
              </div>
              {/* Corner brackets */}
              <div className="absolute top-3 left-3 w-5 h-5 border-l border-t border-aegis-cyan/20" />
              <div className="absolute top-3 right-3 w-5 h-5 border-r border-t border-aegis-cyan/20" />
              <div className="absolute bottom-3 left-3 w-5 h-5 border-l border-b border-aegis-cyan/20" />
              <div className="absolute bottom-3 right-3 w-5 h-5 border-r border-b border-aegis-cyan/20" />
            </div>

            {/* Stats */}
            <div className="space-y-3">
              <StatBar label="DAMAGE" value={weapon.damage} color="bg-aegis-red" />
              <StatBar label="RANGE" value={weapon.range} color="bg-aegis-cyan" />
              <StatBar label="FIRE RATE" value={weapon.fireRate} color="bg-aegis-gold" />
              <StatBar label="ACCURACY" value={weapon.accuracy} color="bg-green-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Star, Crown, Gift, Zap, ChevronRight } from 'lucide-react';

const tiers = [
  { level: 1, reward: 'Basic Camo', type: 'FREE', rarity: 'Common' },
  { level: 10, reward: 'Tactical Gloves', type: 'FREE', rarity: 'Rare' },
  { level: 20, reward: 'Operator Helmet', type: 'PREMIUM', rarity: 'Epic' },
  { level: 30, reward: '500 Coins', type: 'FREE', rarity: 'Common' },
  { level: 40, reward: 'Ice Storm AR Skin', type: 'PREMIUM', rarity: 'Epic' },
  { level: 50, reward: 'Shadow Operative', type: 'PREMIUM', rarity: 'Legendary' },
  { level: 60, reward: 'Tactical Emote', type: 'FREE', rarity: 'Rare' },
  { level: 70, reward: 'Frostbite SMG Skin', type: 'PREMIUM', rarity: 'Legendary' },
  { level: 80, reward: '200 Diamonds', type: 'PREMIUM', rarity: 'Epic' },
  { level: 90, reward: 'Kill Effect: Blizzard', type: 'PREMIUM', rarity: 'Mythic' },
  { level: 100, reward: 'AEGIS Phantom Suit', type: 'PREMIUM', rarity: 'Mythic' },
];

const rarityColors: Record<string, string> = {
  Common: 'text-gray-400 bg-gray-400/10',
  Rare: 'text-blue-400 bg-blue-400/10',
  Epic: 'text-purple-400 bg-purple-400/10',
  Legendary: 'text-yellow-400 bg-yellow-400/10',
  Mythic: 'text-red-400 bg-red-400/10',
};

export default function BattlePass() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-aegis-dark via-aegis-navy/40 to-aegis-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-gold/20 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-aegis-gold text-sm font-medium tracking-widest">SEASONAL PROGRESSION</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-wide">
            BATTLE <span className="text-aegis-gold">PASS</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-px bg-aegis-gold/30" />
            <Crown className="w-4 h-4 text-aegis-gold" />
            <div className="w-12 h-px bg-aegis-gold/30" />
          </div>
          <p className="mt-6 text-aegis-light/70 max-w-2xl mx-auto">
            100 levels of rewards each season. Free track for everyone, Premium track for exclusive
            Legendary and Mythic cosmetics. Zero pay-to-win.
          </p>
        </div>

        {/* Features row */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { icon: Star, label: '100 LEVELS', desc: 'Per season' },
            { icon: Gift, label: 'FREE TRACK', desc: 'For all players' },
            { icon: Crown, label: 'PREMIUM', desc: 'Exclusive skins' },
            { icon: Zap, label: 'BONUS TIER', desc: 'Level 101+' },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.label} className="text-center p-4 rounded-lg border border-aegis-gold/10 bg-aegis-steel/10">
                <Icon className="w-6 h-6 text-aegis-gold mx-auto mb-2" />
                <div className="text-sm font-heading font-bold text-white tracking-wider">{f.label}</div>
                <div className="text-xs text-aegis-light/40 mt-1">{f.desc}</div>
              </div>
            );
          })}
        </div>

        {/* Tier preview */}
        <div className={`rounded-xl border border-aegis-steel/30 bg-aegis-steel/10 overflow-hidden transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="p-6 border-b border-aegis-steel/20">
            <h3 className="font-heading font-bold text-white tracking-wider flex items-center gap-2">
              <Star className="w-4 h-4 text-aegis-gold" />
              SEASON 1 — OPERATION FROSTLINE
            </h3>
          </div>

          {/* Scrollable tier list */}
          <div className="overflow-x-auto">
            <div className="flex gap-3 p-6 min-w-max">
              {tiers.map((tier, i) => (
                <div
                  key={tier.level}
                  className={`relative shrink-0 w-36 rounded-lg border p-4 transition-all duration-300 hover:-translate-y-1 ${
                    tier.type === 'PREMIUM'
                      ? 'border-aegis-gold/30 bg-gradient-to-b from-aegis-gold/5 to-transparent'
                      : 'border-aegis-steel/30 bg-aegis-dark/40'
                  }`}
                >
                  {/* Level */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-aegis-light/40">LV.{tier.level}</span>
                    {tier.type === 'PREMIUM' && (
                      <Crown className="w-3 h-3 text-aegis-gold" />
                    )}
                  </div>

                  {/* Visual box */}
                  <div className={`w-full aspect-square rounded bg-aegis-dark/60 border border-aegis-steel/20 flex items-center justify-center mb-3 ${
                    tier.rarity === 'Mythic' ? 'border-red-500/30' :
                    tier.rarity === 'Legendary' ? 'border-yellow-500/30' :
                    tier.rarity === 'Epic' ? 'border-purple-500/30' : 'border-aegis-steel/20'
                  }`}>
                    <Gift className={`w-6 h-6 ${
                      tier.rarity === 'Mythic' ? 'text-red-400/40' :
                      tier.rarity === 'Legendary' ? 'text-yellow-400/40' :
                      tier.rarity === 'Epic' ? 'text-purple-400/40' : 'text-aegis-light/20'
                    }`} />
                  </div>

                  {/* Info */}
                  <div className="text-xs font-medium text-white truncate">{tier.reward}</div>
                  <div className={`inline-block mt-1 px-1.5 py-0.5 rounded text-xs ${rarityColors[tier.rarity]}`}>
                    {tier.rarity}
                  </div>

                  {/* Arrow connector */}
                  {i < tiers.length - 1 && (
                    <div className="absolute top-1/2 -right-2.5 text-aegis-steel/30">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

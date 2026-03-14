import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Lock, ChevronLeft, ChevronRight, Star, Gem, Zap, Crown } from 'lucide-react'

interface BPReward {
  level: number
  name: string
  type: string
  rarity: string
  premium: boolean
}

const rewards: BPReward[] = Array.from({ length: 20 }, (_, i) => {
  const level = i + 1
  const types = ['Weapon Skin', 'Coins x500', 'Operator Skin', 'Emote', 'Badge', 'XP Boost', 'Calling Card', 'Kill Effect', 'Camo', 'Diamonds x50']
  const rarities = ['Common', 'Common', 'Rare', 'Common', 'Rare', 'Common', 'Epic', 'Common', 'Rare', 'Legendary']
  const names = ['Frost Camo', '500 Coins', 'Arctic Recon', 'Tactical Salute', 'Frostline Badge', '2H XP Boost', 'Ice Storm Card', 'Shatter Effect', 'Snow Digital', '50 Diamonds']
  return {
    level,
    name: names[i % 10],
    type: types[i % 10],
    rarity: rarities[i % 10],
    premium: i % 3 === 2,
  }
})

const rarityColors: Record<string, string> = {
  Common: '#9e9e9e',
  Rare: '#42a5f5',
  Epic: '#9c27b0',
  Legendary: '#d4a853',
  Mythic: '#e63946',
}

const currentLevel = 47

export default function BattlePassPage() {
  const [scrollOffset, setScrollOffset] = useState(0)

  return (
    <div className="min-h-full p-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Trophy className="w-5 h-5 text-aegis-gold" />
          <span className="text-xs font-heading font-bold tracking-widest text-aegis-gold uppercase">SEASON 1</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-display font-black text-white tracking-wider">BATTLE PASS</h1>
          <div className="flex items-center gap-4">
            <div className="glass-panel rounded-lg px-4 py-2">
              <div className="text-[10px] text-aegis-light font-mono">CURRENT LEVEL</div>
              <div className="text-lg font-display font-bold text-aegis-gold">{currentLevel} / 100</div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary px-6 py-3 rounded-lg text-sm flex items-center gap-2 cursor-pointer"
            >
              <Crown className="w-4 h-4" />
              UPGRADE TO PREMIUM
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Season Progress */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-panel rounded-xl p-5 mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Zap className="w-4 h-4 text-aegis-red" />
            <span className="text-xs font-heading font-bold text-white tracking-wider">SEASON PROGRESS</span>
          </div>
          <span className="text-xs font-mono text-aegis-light">24 DAYS REMAINING</span>
        </div>
        <div className="h-3 bg-aegis-gray/50 rounded-full overflow-hidden relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${currentLevel}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="h-full rounded-full relative"
            style={{ background: 'linear-gradient(90deg, #e63946, #d4a853)' }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-lg flex items-center justify-center">
              <Star className="w-3 h-3 text-aegis-red" />
            </div>
          </motion.div>
          {/* Level markers */}
          {[25, 50, 75].map(mark => (
            <div key={mark} className="absolute top-0 h-full w-px bg-aegis-light/20" style={{ left: `${mark}%` }}>
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-aegis-light font-mono">{mark}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-6 text-[10px] text-aegis-light font-mono">
          <span>LVL 1</span>
          <span>LVL 100</span>
        </div>
      </motion.div>

      {/* Battle Pass Track */}
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-heading font-bold text-white tracking-wider">REWARD TRACK</h2>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setScrollOffset(Math.max(0, scrollOffset - 1))}
              className="p-1.5 rounded-md glass-panel hover:border-aegis-red/30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-aegis-light" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setScrollOffset(Math.min(12, scrollOffset + 1))}
              className="p-1.5 rounded-md glass-panel hover:border-aegis-red/30 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-aegis-light" />
            </motion.button>
          </div>
        </div>

        <div className="overflow-hidden">
          <motion.div
            animate={{ x: -scrollOffset * 150 }}
            transition={{ duration: 0.3 }}
            className="flex gap-3"
          >
            {rewards.map((reward, i) => {
              const unlocked = reward.level <= currentLevel
              const rarityColor = rarityColors[reward.rarity] || '#9e9e9e'
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className={`shrink-0 w-36 glass-panel rounded-xl overflow-hidden transition-all ${
                    unlocked ? 'border-aegis-green/30' : reward.premium ? 'border-aegis-gold/20' : ''
                  }`}
                >
                  {/* Level indicator */}
                  <div className={`text-center py-1.5 text-[10px] font-display font-bold tracking-wider ${
                    unlocked ? 'bg-aegis-green/20 text-aegis-green' : 'bg-aegis-gray/30 text-aegis-light'
                  }`}>
                    LVL {reward.level}
                  </div>

                  {/* Reward preview */}
                  <div className="h-24 relative flex items-center justify-center" style={{
                    background: `linear-gradient(135deg, ${rarityColor}15, ${rarityColor}05)`
                  }}>
                    {unlocked ? (
                      <Star className="w-8 h-8" style={{ color: rarityColor }} />
                    ) : (
                      <Lock className="w-6 h-6 text-aegis-gray" />
                    )}
                    {reward.premium && (
                      <div className="absolute top-1 right-1">
                        <Crown className="w-3 h-3 text-aegis-gold" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-2.5">
                    <div className="text-[9px] font-bold px-1.5 py-0.5 rounded inline-block mb-1" style={{
                      backgroundColor: rarityColor + '20',
                      color: rarityColor,
                    }}>
                      {reward.rarity.toUpperCase()}
                    </div>
                    <div className="text-[10px] font-heading font-bold text-white truncate">{reward.name}</div>
                    <div className="text-[9px] text-aegis-light">{reward.type}</div>
                    {reward.premium && (
                      <div className="flex items-center gap-1 mt-1">
                        <Gem className="w-2.5 h-2.5 text-aegis-gold" />
                        <span className="text-[9px] text-aegis-gold font-bold">PREMIUM</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Challenges */}
      <div className="mt-8">
        <h2 className="text-lg font-heading font-bold text-white tracking-wider flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-aegis-red" />
          WEEKLY CHALLENGES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { task: 'Get 50 eliminations', progress: 38, total: 50, xp: 5000 },
            { task: 'Win 5 matches', progress: 3, total: 5, xp: 3000 },
            { task: 'Deal 20,000 damage', progress: 14200, total: 20000, xp: 4000 },
            { task: 'Complete 10 matches with friends', progress: 7, total: 10, xp: 3500 },
            { task: 'Land 20 headshots with sniper', progress: 12, total: 20, xp: 4500 },
            { task: 'Play 3 Clash Squad matches', progress: 1, total: 3, xp: 2000 },
          ].map((challenge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="glass-panel rounded-xl p-4 hover:border-aegis-red/20 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-heading font-semibold text-white">{challenge.task}</span>
                <span className="text-[10px] text-aegis-gold font-mono">+{challenge.xp} XP</span>
              </div>
              <div className="h-1.5 bg-aegis-gray/50 rounded-full overflow-hidden mb-1">
                <div
                  className="h-full rounded-full bg-aegis-red"
                  style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-aegis-light font-mono text-right">
                {challenge.progress.toLocaleString()} / {challenge.total.toLocaleString()}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

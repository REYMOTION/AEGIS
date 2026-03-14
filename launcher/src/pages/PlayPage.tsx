import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Users, Shield, Swords, Target, Crosshair, Trophy, Bot, UserCircle, Lock, ChevronRight, Zap, Clock } from 'lucide-react'

interface GameMode {
  id: string
  name: string
  desc: string
  players: string
  icon: React.ElementType
  color: string
  gradient: string
  features: string[]
  locked?: boolean
}

const gameModes: GameMode[] = [
  {
    id: 'ranked',
    name: 'RANKED',
    desc: 'Competitive 50-player matches. Climb the ranks from Bronze to Master.',
    players: '50 Players',
    icon: Trophy,
    color: '#d4a853',
    gradient: 'from-yellow-900/40 to-amber-900/20',
    features: ['Skill-Based Matchmaking', 'Ranked Points (RP)', 'Season Rewards', 'Anti-Cheat Monitored'],
  },
  {
    id: 'mixed',
    name: 'MIXED MODE',
    desc: 'Players + AI bots. Perfect for fast matches and practice.',
    players: '50 Mixed',
    icon: Bot,
    color: '#4fc3f7',
    gradient: 'from-blue-900/40 to-cyan-900/20',
    features: ['AI Auto-Fill', 'Adaptive Difficulty', 'Fast Queue', 'Beginner Friendly'],
  },
  {
    id: 'classic',
    name: 'CLASSIC / SQUAD',
    desc: 'Traditional FPS experience. Solo or squad up with friends.',
    players: 'Solo / Squad',
    icon: Users,
    color: '#4caf50',
    gradient: 'from-green-900/40 to-emerald-900/20',
    features: ['Solo Queue', 'Squad (3-4)', 'Standard Objectives', 'Custom Loadouts'],
  },
  {
    id: 'clash',
    name: 'CLASH SQUAD',
    desc: 'Fast-paced 4v4 tactical rounds. Buy weapons each round.',
    players: '4v4',
    icon: Swords,
    color: '#e63946',
    gradient: 'from-red-900/40 to-rose-900/20',
    features: ['Best of 7 Rounds', 'Buy System', 'No Respawn', 'Esports Ready'],
  },
  {
    id: 'training',
    name: 'TRAINING GROUNDS',
    desc: 'Master your aim, learn recoil patterns, and test loadouts.',
    players: 'Solo',
    icon: Target,
    color: '#ff6d00',
    gradient: 'from-orange-900/40 to-amber-900/20',
    features: ['Weapon Testing', 'Recoil Practice', 'Moving Targets', 'Damage Display'],
  },
  {
    id: 'custom',
    name: 'CUSTOM ROOM',
    desc: 'Create private matches with full control over settings.',
    players: 'Custom',
    icon: Shield,
    color: '#9c27b0',
    gradient: 'from-purple-900/40 to-violet-900/20',
    features: ['Password Protected', 'Map Selection', 'AI Toggle', 'Spectator Slots'],
  },
]

const maps = [
  { name: 'FROSTLINE', type: 'Snow', status: 'active' },
  { name: 'BLACK DUNE', type: 'Desert', status: 'active' },
  { name: 'IRON WOLF', type: 'Mountain', status: 'active' },
  { name: 'EMBER RAIN', type: 'Urban', status: 'active' },
  { name: 'SANDSTRIKE', type: 'Coast', status: 'active' },
]

export default function PlayPage() {
  const [selectedMode, setSelectedMode] = useState<string>('ranked')
  const [isSearching, setIsSearching] = useState(false)

  const activeMode = gameModes.find(m => m.id === selectedMode)

  return (
    <div className="min-h-full p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-1">
          <Crosshair className="w-5 h-5 text-aegis-red" />
          <span className="text-xs font-heading font-bold tracking-widest text-aegis-red uppercase">SELECT MODE</span>
        </div>
        <h1 className="text-4xl font-display font-black text-white tracking-wider">DEPLOY</h1>
      </motion.div>

      <div className="grid grid-cols-12 gap-6">
        {/* Mode Selection Grid */}
        <div className="col-span-12 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3">
            {gameModes.map((mode, i) => {
              const Icon = mode.icon
              const isSelected = selectedMode === mode.id
              return (
                <motion.div
                  key={mode.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  onClick={() => setSelectedMode(mode.id)}
                  className={`glass-panel rounded-xl p-5 cursor-pointer transition-all relative overflow-hidden bg-gradient-to-br ${mode.gradient} ${
                    isSelected ? 'border-2' : 'hover:border-white/10'
                  }`}
                  style={isSelected ? { borderColor: mode.color + '80' } : {}}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="selectedGlow"
                      className="absolute inset-0 opacity-10"
                      style={{ background: `radial-gradient(circle at center, ${mode.color}, transparent 70%)` }}
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: mode.color + '20' }}>
                        <Icon className="w-5 h-5" style={{ color: mode.color }} />
                      </div>
                      {mode.locked && <Lock className="w-4 h-4 text-aegis-light" />}
                    </div>
                    <h3 className="text-sm font-display font-bold text-white tracking-wider mb-1">{mode.name}</h3>
                    <p className="text-[11px] text-aegis-light leading-relaxed mb-3">{mode.desc}</p>
                    <div className="flex items-center gap-2">
                      <Users className="w-3 h-3 text-aegis-light" />
                      <span className="text-[10px] text-aegis-light font-mono">{mode.players}</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Right Panel - Mode Details */}
        <div className="col-span-12 lg:col-span-5">
          <AnimatePresence mode="wait">
            {activeMode && (
              <motion.div
                key={activeMode.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Mode Info Panel */}
                <div className="glass-panel rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 opacity-5" style={{
                    background: `radial-gradient(circle, ${activeMode.color}, transparent 70%)`
                  }} />
                  <div className="relative z-10">
                    <div className="text-xs font-mono tracking-widest mb-2" style={{ color: activeMode.color }}>
                      MODE BRIEFING
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white tracking-wider mb-3">
                      {activeMode.name}
                    </h2>
                    <p className="text-sm text-aegis-light leading-relaxed mb-5">{activeMode.desc}</p>

                    <div className="space-y-2 mb-6">
                      {activeMode.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <ChevronRight className="w-3 h-3" style={{ color: activeMode.color }} />
                          <span className="text-xs text-aegis-light">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setIsSearching(!isSearching)}
                      className="btn-primary w-full py-3.5 rounded-lg flex items-center justify-center gap-3 text-base cursor-pointer"
                    >
                      {isSearching ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          SEARCHING...
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5" fill="white" />
                          START MATCH
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* Map Rotation */}
                <div className="glass-panel rounded-xl p-5">
                  <h3 className="text-xs font-heading font-bold text-white tracking-wider mb-3 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-aegis-red" />
                    MAP ROTATION
                  </h3>
                  <div className="space-y-2">
                    {maps.map((map) => (
                      <div key={map.name} className="flex items-center justify-between py-1.5 px-2 rounded-md hover:bg-aegis-steel/30 transition-colors">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-aegis-green" />
                          <span className="text-xs font-display font-bold text-white tracking-wider">{map.name}</span>
                        </div>
                        <span className="text-[10px] text-aegis-light">{map.type}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Queue Info */}
                <div className="glass-panel rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-aegis-light" />
                    <div>
                      <div className="text-[10px] text-aegis-light font-mono">EST. WAIT TIME</div>
                      <div className="text-sm font-display font-bold text-white">~0:45</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <UserCircle className="w-4 h-4 text-aegis-light" />
                    <div>
                      <div className="text-[10px] text-aegis-light font-mono">IN QUEUE</div>
                      <div className="text-sm font-display font-bold text-aegis-green">3,214</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

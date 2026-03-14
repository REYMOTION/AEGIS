import { motion } from 'framer-motion'
import { User, Trophy, Target, Crosshair, Clock, Swords, Shield, Star, ChevronRight, Award, TrendingUp, Flame } from 'lucide-react'

const playerStats = {
  name: 'GHOST_REAPER',
  level: 87,
  rank: 'DIAMOND III',
  rankColor: '#4fc3f7',
  xpProgress: 72,
  totalKills: 15420,
  totalDeaths: 8230,
  kd: '1.87',
  winRate: '54.2%',
  headshots: 4821,
  matches: 2341,
  playtime: '842h',
  mvpCount: 312,
}

const recentMatches = [
  { map: 'FROSTLINE', mode: 'Ranked', result: 'Victory', kills: 12, deaths: 3, kd: '4.0', time: '24m', mvp: true },
  { map: 'BLACK DUNE', mode: 'Mixed', result: 'Victory', kills: 8, deaths: 5, kd: '1.6', time: '18m', mvp: false },
  { map: 'IRON WOLF', mode: 'Ranked', result: 'Defeat', kills: 6, deaths: 7, kd: '0.9', time: '22m', mvp: false },
  { map: 'EMBER RAIN', mode: 'Clash Squad', result: 'Victory', kills: 15, deaths: 2, kd: '7.5', time: '12m', mvp: true },
  { map: 'SANDSTRIKE', mode: 'Ranked', result: 'Victory', kills: 10, deaths: 4, kd: '2.5', time: '20m', mvp: false },
]

const badges = [
  { name: 'Sharpshooter', desc: '1000 Headshots', color: '#e63946', icon: Target },
  { name: 'Veteran', desc: '500+ Hours', color: '#d4a853', icon: Clock },
  { name: 'Tactician', desc: '100 MVPs', color: '#4fc3f7', icon: Trophy },
  { name: 'Iron Will', desc: '10 Win Streak', color: '#4caf50', icon: Shield },
  { name: 'Elite', desc: 'Diamond Rank', color: '#9c27b0', icon: Star },
  { name: 'Inferno', desc: '50 Kill Game', color: '#ff6d00', icon: Flame },
]

const weaponStats = [
  { name: 'AK-103', kills: 4230, accuracy: '24.5%', headshot: '31%' },
  { name: 'AWM', kills: 2810, accuracy: '42.1%', headshot: '68%' },
  { name: 'M4A1', kills: 3120, accuracy: '27.8%', headshot: '29%' },
  { name: 'MP5', kills: 1890, accuracy: '22.3%', headshot: '22%' },
]

function StatCard({ label, value, icon: Icon, color }: { label: string; value: string | number; icon: React.ElementType; color: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
      className="glass-panel rounded-xl p-4 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-16 h-16 opacity-5" style={{
        background: `radial-gradient(circle, ${color}, transparent 70%)`
      }} />
      <Icon className="w-4 h-4 mb-2" style={{ color }} />
      <div className="text-[10px] text-aegis-light font-mono tracking-wider">{label}</div>
      <div className="text-lg font-display font-bold text-white">{value}</div>
    </motion.div>
  )
}

export default function ProfilePage() {
  return (
    <div className="min-h-full p-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <User className="w-5 h-5 text-aegis-red" />
          <span className="text-xs font-heading font-bold tracking-widest text-aegis-red uppercase">OPERATIVE DOSSIER</span>
        </div>
        <h1 className="text-4xl font-display font-black text-white tracking-wider">PROFILE</h1>
      </motion.div>

      {/* Player Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-panel rounded-xl p-6 mb-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-5" style={{
          background: 'radial-gradient(ellipse at 30% 50%, #4fc3f7, transparent 60%)'
        }} />
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-20 h-20 rounded-xl flex items-center justify-center" style={{
            background: 'linear-gradient(135deg, #1e88e520, #e6394620)'
          }}>
            <User className="w-10 h-10 text-aegis-light" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-display font-bold text-white tracking-wider">{playerStats.name}</h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded tracking-wider" style={{
                backgroundColor: playerStats.rankColor + '20',
                color: playerStats.rankColor,
              }}>
                {playerStats.rank}
              </span>
            </div>
            <div className="flex items-center gap-4 mb-3">
              <span className="text-xs text-aegis-light font-mono">LEVEL {playerStats.level}</span>
              <span className="text-xs text-aegis-light font-mono">{playerStats.playtime} PLAYED</span>
              <span className="text-xs text-aegis-light font-mono">{playerStats.matches} MATCHES</span>
            </div>
            <div className="w-full max-w-md h-2 bg-aegis-gray/50 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${playerStats.xpProgress}%` }}
                transition={{ duration: 1.2 }}
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${playerStats.rankColor}, #d4a853)` }}
              />
            </div>
            <div className="text-[10px] text-aegis-light font-mono mt-1">{playerStats.xpProgress}% to Level {playerStats.level + 1}</div>
          </div>
          <div className="hidden lg:flex items-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-white">{playerStats.kd}</div>
              <div className="text-[10px] text-aegis-light font-mono">K/D RATIO</div>
            </div>
            <div className="w-px h-12 bg-aegis-gray/30" />
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-aegis-green">{playerStats.winRate}</div>
              <div className="text-[10px] text-aegis-light font-mono">WIN RATE</div>
            </div>
            <div className="w-px h-12 bg-aegis-gray/30" />
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-aegis-gold">{playerStats.mvpCount}</div>
              <div className="text-[10px] text-aegis-light font-mono">MVP COUNT</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard label="TOTAL KILLS" value={playerStats.totalKills.toLocaleString()} icon={Crosshair} color="#e63946" />
        <StatCard label="HEADSHOTS" value={playerStats.headshots.toLocaleString()} icon={Target} color="#d4a853" />
        <StatCard label="WIN RATE" value={playerStats.winRate} icon={TrendingUp} color="#4caf50" />
        <StatCard label="MVP AWARDS" value={playerStats.mvpCount} icon={Award} color="#4fc3f7" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Recent Matches */}
        <div className="col-span-12 lg:col-span-7">
          <h2 className="text-lg font-heading font-bold text-white tracking-wider flex items-center gap-2 mb-4">
            <Swords className="w-4 h-4 text-aegis-red" />
            RECENT MATCHES
          </h2>
          <div className="space-y-2">
            {recentMatches.map((match, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                className="glass-panel rounded-lg p-3.5 flex items-center justify-between cursor-pointer hover:border-aegis-red/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-1.5 h-10 rounded-full ${match.result === 'Victory' ? 'bg-aegis-green' : 'bg-aegis-red'}`} />
                  <div>
                    <div className="text-xs font-display font-bold text-white tracking-wider">{match.map}</div>
                    <div className="text-[10px] text-aegis-light">{match.mode}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-xs">
                  <div className={`font-heading font-bold ${match.result === 'Victory' ? 'text-aegis-green' : 'text-aegis-red'}`}>
                    {match.result.toUpperCase()}
                  </div>
                  <div className="text-aegis-light font-mono">{match.kills}/{match.deaths}</div>
                  <div className="text-aegis-light font-mono">KD {match.kd}</div>
                  <div className="text-aegis-light font-mono">{match.time}</div>
                  {match.mvp && (
                    <span className="text-[9px] font-bold text-aegis-gold bg-aegis-gold/20 px-2 py-0.5 rounded">MVP</span>
                  )}
                  <ChevronRight className="w-3.5 h-3.5 text-aegis-gray group-hover:text-white transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-12 lg:col-span-5 space-y-6">
          {/* Badges */}
          <div>
            <h2 className="text-lg font-heading font-bold text-white tracking-wider flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-aegis-gold" />
              BADGES
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {badges.map((badge, i) => {
                const Icon = badge.icon
                return (
                  <motion.div
                    key={badge.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="glass-panel rounded-lg p-3 text-center cursor-pointer hover:border-aegis-gold/30 transition-all"
                  >
                    <div className="w-8 h-8 mx-auto rounded-lg flex items-center justify-center mb-1.5" style={{
                      background: badge.color + '20'
                    }}>
                      <Icon className="w-4 h-4" style={{ color: badge.color }} />
                    </div>
                    <div className="text-[10px] font-heading font-bold text-white">{badge.name}</div>
                    <div className="text-[9px] text-aegis-light">{badge.desc}</div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Top Weapons */}
          <div>
            <h2 className="text-lg font-heading font-bold text-white tracking-wider flex items-center gap-2 mb-4">
              <Crosshair className="w-4 h-4 text-aegis-red" />
              TOP WEAPONS
            </h2>
            <div className="space-y-2">
              {weaponStats.map((w, i) => (
                <motion.div
                  key={w.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="glass-panel rounded-lg p-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-display font-bold text-aegis-light w-4">{i + 1}</span>
                    <span className="text-xs font-display font-bold text-white tracking-wider">{w.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] font-mono text-aegis-light">
                    <span>{w.kills} kills</span>
                    <span>{w.accuracy} acc</span>
                    <span className="text-aegis-gold">{w.headshot} HS</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

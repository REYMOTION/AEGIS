import { motion } from 'framer-motion'
import { Play, ChevronRight, Clock, Users, Star, Flame, Zap, Trophy, Shield, Swords, Crosshair, Gamepad2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const newsItems = [
  {
    id: 1,
    tag: 'UPDATE',
    tagColor: 'bg-aegis-blue',
    title: 'Season 1: Operation Frostline Now Live',
    desc: 'New snow map, weapons, and Battle Pass available. Deploy to the frozen battlefield.',
    time: '2 hours ago',
    image: 'linear-gradient(135deg, #1a3a5c, #0d1b2a)',
  },
  {
    id: 2,
    tag: 'EVENT',
    tagColor: 'bg-aegis-gold',
    title: 'Double XP Weekend — Limited Time',
    desc: 'Earn double XP and Battle Pass progress in all modes this weekend.',
    time: '5 hours ago',
    image: 'linear-gradient(135deg, #5c3a1a, #2a1b0d)',
  },
  {
    id: 3,
    tag: 'PATCH',
    tagColor: 'bg-aegis-green',
    title: 'Weapon Balance Update v1.0.3',
    desc: 'AK-103 recoil adjusted. MP5 damage buffed. See full patch notes.',
    time: '1 day ago',
    image: 'linear-gradient(135deg, #1a5c3a, #0d2a1b)',
  },
]

const operations = [
  { name: 'FROSTLINE', theme: 'Snow', color: '#4fc3f7', gradient: 'from-blue-900/60 to-cyan-900/30' },
  { name: 'BLACK DUNE', theme: 'Desert', color: '#ff8a65', gradient: 'from-orange-900/60 to-amber-900/30' },
  { name: 'IRON WOLF', theme: 'Mountain', color: '#a5d6a7', gradient: 'from-green-900/60 to-emerald-900/30' },
  { name: 'EMBER RAIN', theme: 'Urban Fire', color: '#ef5350', gradient: 'from-red-900/60 to-orange-900/30' },
  { name: 'SANDSTRIKE', theme: 'Coast', color: '#42a5f5', gradient: 'from-indigo-900/60 to-blue-900/30' },
]

const stats = [
  { label: 'PLAYERS ONLINE', value: '47,832', icon: Users, color: 'text-aegis-green' },
  { label: 'MATCHES TODAY', value: '12,491', icon: Swords, color: 'text-aegis-blue' },
  { label: 'YOUR RANK', value: 'DIAMOND III', icon: Trophy, color: 'text-aegis-gold' },
  { label: 'SEASON ENDS', value: '24D 13H', icon: Clock, color: 'text-aegis-red' },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-full">
      {/* Hero Section */}
      <div className="relative h-80 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, #0d1b2a 0%, #1a2940 30%, #0d1b2a 60%, #152238 100%)'
        }}>
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: 'linear-gradient(rgba(230,57,70,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10" style={{
            background: 'radial-gradient(circle, #e63946, transparent 70%)'
          }} />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full opacity-8" style={{
            background: 'radial-gradient(circle, #1e88e5, transparent 70%)'
          }} />
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-aegis-darker to-transparent" />

        <div className="relative z-10 h-full flex items-center px-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-aegis-red" />
                <span className="text-xs font-heading font-bold tracking-widest text-aegis-red uppercase">
                  REY GAMES PRESENTS
                </span>
              </div>
              <h1 className="text-6xl font-display font-black text-white mb-2 tracking-wider">
                A<span className="text-aegis-red">E</span>GIS
              </h1>
              <p className="text-aegis-light text-sm leading-relaxed max-w-lg mb-6">
                The most powerful tactical FPS — featuring realistic combat, 
                AI-driven highlights, and an ever-evolving battlefield experience.
              </p>
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/play')}
                  className="btn-primary px-8 py-3 rounded-lg flex items-center gap-3 text-lg cursor-pointer"
                >
                  <Play className="w-5 h-5" fill="white" />
                  DEPLOY NOW
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-lg border border-aegis-gray/50 text-aegis-light hover:text-white hover:border-aegis-light/50 transition-all font-heading font-semibold tracking-wider cursor-pointer"
                >
                  WATCH TRAILER
                </motion.button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="ml-auto text-right hidden lg:block"
          >
            <div className="glass-panel rounded-xl p-5 military-clip">
              <div className="text-xs text-aegis-gold font-mono tracking-widest mb-1">CURRENT OPERATION</div>
              <div className="text-2xl font-display font-bold text-white tracking-wider mb-2">FROSTLINE</div>
              <div className="flex items-center gap-2 justify-end text-xs text-aegis-light">
                <Flame className="w-3.5 h-3.5 text-aegis-red" />
                <span>Season 1 Active</span>
              </div>
              <div className="mt-3 flex items-center gap-2 justify-end">
                <div className="text-[10px] text-aegis-light font-mono">BATTLE PASS LVL</div>
                <div className="text-lg font-display font-bold text-aegis-gold">47</div>
              </div>
              <div className="mt-2 h-1.5 bg-aegis-gray/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '47%' }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #e63946, #d4a853)' }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Live Stats Bar */}
      <div className="px-8 -mt-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-panel rounded-xl p-4 flex items-center justify-between"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <div>
                  <div className="text-[10px] text-aegis-light font-mono tracking-wider">{stat.label}</div>
                  <div className={`text-sm font-display font-bold ${stat.color}`}>{stat.value}</div>
                </div>
                {i < stats.length - 1 && <div className="w-px h-8 bg-aegis-gray/30 ml-6" />}
              </div>
            )
          })}
        </motion.div>
      </div>

      {/* Content Grid */}
      <div className="px-8 py-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-heading font-bold text-white tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-aegis-red" />
              LATEST INTEL
            </h2>
            <button className="text-xs text-aegis-light hover:text-white transition-colors flex items-center gap-1 font-heading tracking-wider cursor-pointer">
              VIEW ALL <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {newsItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="glass-panel rounded-xl p-4 flex gap-4 cursor-pointer hover:border-aegis-red/30 transition-all group"
              >
                <div className="w-28 h-20 rounded-lg shrink-0 overflow-hidden" style={{ background: item.image }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white/30" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`${item.tagColor} text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-wider`}>
                      {item.tag}
                    </span>
                    <span className="text-[10px] text-aegis-light font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.time}
                    </span>
                  </div>
                  <h3 className="text-sm font-heading font-bold text-white group-hover:text-aegis-red transition-colors truncate">
                    {item.title}
                  </h3>
                  <p className="text-xs text-aegis-light mt-0.5 line-clamp-1">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-aegis-gray group-hover:text-aegis-red transition-colors shrink-0 self-center" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 space-y-6">
          <div>
            <h2 className="text-lg font-heading font-bold text-white tracking-wider flex items-center gap-2 mb-4">
              <Crosshair className="w-4 h-4 text-aegis-red" />
              OPERATIONS
            </h2>
            <div className="space-y-2">
              {operations.map((op, i) => (
                <motion.div
                  key={op.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.08 }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  className={`glass-panel rounded-lg p-3 flex items-center justify-between cursor-pointer hover:border-aegis-red/30 transition-all bg-gradient-to-r ${op.gradient}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ background: `${op.color}20` }}>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: op.color }} />
                    </div>
                    <div>
                      <div className="text-xs font-display font-bold text-white tracking-wider">{op.name}</div>
                      <div className="text-[10px] text-aegis-light">{op.theme}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-aegis-light" />
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="glass-panel rounded-xl p-5 border-aegis-red/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 opacity-5" style={{
              background: 'radial-gradient(circle, #e63946, transparent 70%)'
            }} />
            <h3 className="text-sm font-heading font-bold text-white tracking-wider mb-3 flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-aegis-red" />
              QUICK MATCH
            </h3>
            <p className="text-xs text-aegis-light mb-4">Jump into action. Matchmaking will find the best lobby for you.</p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/play')}
              className="btn-primary w-full py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <Play className="w-4 h-4" fill="white" />
              FIND MATCH
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Crosshair, ChevronRight, Shield, Zap, Target, Eye } from 'lucide-react'

interface Weapon {
  id: string
  name: string
  category: string
  damage: number
  fireRate: number
  accuracy: number
  range: number
  mobility: number
  color: string
}

const categories = ['ALL', 'ASSAULT RIFLES', 'SMGs', 'SNIPERS', 'SHOTGUNS', 'PISTOLS', 'LMGs']

const weapons: Weapon[] = [
  { id: 'ak103', name: 'AK-103', category: 'ASSAULT RIFLES', damage: 78, fireRate: 65, accuracy: 70, range: 75, mobility: 60, color: '#e63946' },
  { id: 'm4a1', name: 'M4A1', category: 'ASSAULT RIFLES', damage: 72, fireRate: 75, accuracy: 80, range: 70, mobility: 68, color: '#1e88e5' },
  { id: 'scarl', name: 'SCAR-L', category: 'ASSAULT RIFLES', damage: 75, fireRate: 68, accuracy: 78, range: 72, mobility: 62, color: '#ff6d00' },
  { id: 'mp5', name: 'MP5', category: 'SMGs', damage: 55, fireRate: 85, accuracy: 72, range: 45, mobility: 88, color: '#4caf50' },
  { id: 'ump45', name: 'UMP-45', category: 'SMGs', damage: 62, fireRate: 72, accuracy: 68, range: 50, mobility: 82, color: '#9c27b0' },
  { id: 'awm', name: 'AWM', category: 'SNIPERS', damage: 98, fireRate: 20, accuracy: 95, range: 98, mobility: 30, color: '#00bcd4' },
  { id: 'kar98', name: 'KAR-98K', category: 'SNIPERS', damage: 92, fireRate: 25, accuracy: 90, range: 95, mobility: 35, color: '#d4a853' },
  { id: 'spas12', name: 'SPAS-12', category: 'SHOTGUNS', damage: 95, fireRate: 30, accuracy: 40, range: 20, mobility: 55, color: '#ef5350' },
  { id: 'deagle', name: 'DESERT EAGLE', category: 'PISTOLS', damage: 75, fireRate: 40, accuracy: 65, range: 40, mobility: 90, color: '#ffd54f' },
  { id: 'm249', name: 'M249', category: 'LMGs', damage: 70, fireRate: 90, accuracy: 50, range: 68, mobility: 25, color: '#78909c' },
]

const attachmentSlots = [
  { name: 'MUZZLE', equipped: 'Suppressor MK-II' },
  { name: 'BARREL', equipped: 'Heavy Barrel' },
  { name: 'OPTIC', equipped: 'Holographic Sight' },
  { name: 'GRIP', equipped: 'Vertical Foregrip' },
  { name: 'MAG', equipped: 'Extended Mag (40)' },
  { name: 'STOCK', equipped: 'Tactical Stock' },
]

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] text-aegis-light font-mono w-16 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-aegis-gray/40 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
      <span className="text-[10px] font-display font-bold text-white w-6 text-right">{value}</span>
    </div>
  )
}

export default function ArmoryPage() {
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [selectedWeapon, setSelectedWeapon] = useState<Weapon>(weapons[0])

  const filtered = activeCategory === 'ALL' ? weapons : weapons.filter(w => w.category === activeCategory)

  return (
    <div className="min-h-full p-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Crosshair className="w-5 h-5 text-aegis-red" />
          <span className="text-xs font-heading font-bold tracking-widest text-aegis-red uppercase">GUNSMITH</span>
        </div>
        <h1 className="text-4xl font-display font-black text-white tracking-wider">ARMORY</h1>
      </motion.div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-1 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-[10px] font-heading font-bold tracking-wider rounded-md transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === cat
                ? 'bg-aegis-red text-white'
                : 'text-aegis-light hover:text-white hover:bg-aegis-steel/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Weapon List */}
        <div className="col-span-12 lg:col-span-4">
          <div className="space-y-2">
            {filtered.map((weapon, i) => (
              <motion.div
                key={weapon.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                onClick={() => setSelectedWeapon(weapon)}
                className={`glass-panel rounded-lg p-4 cursor-pointer transition-all flex items-center justify-between group ${
                  selectedWeapon.id === weapon.id ? 'border-2' : 'hover:border-white/10'
                }`}
                style={selectedWeapon.id === weapon.id ? { borderColor: weapon.color + '80' } : {}}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: weapon.color + '20' }}>
                    <Crosshair className="w-5 h-5" style={{ color: weapon.color }} />
                  </div>
                  <div>
                    <div className="text-xs font-display font-bold text-white tracking-wider">{weapon.name}</div>
                    <div className="text-[10px] text-aegis-light">{weapon.category}</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-aegis-gray group-hover:text-white transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Weapon Detail */}
        <div className="col-span-12 lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedWeapon.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {/* Weapon Preview */}
              <div className="glass-panel rounded-xl p-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-5" style={{
                  background: `radial-gradient(ellipse at center, ${selectedWeapon.color}, transparent 70%)`
                }} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-[10px] font-mono tracking-widest mb-1" style={{ color: selectedWeapon.color }}>
                        {selectedWeapon.category}
                      </div>
                      <h2 className="text-3xl font-display font-bold text-white tracking-wider">{selectedWeapon.name}</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 rounded-lg glass-panel hover:border-aegis-red/30 cursor-pointer"
                      >
                        <Eye className="w-4 h-4 text-aegis-light" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Weapon visual placeholder */}
                  <div className="h-40 flex items-center justify-center rounded-lg mb-4" style={{
                    background: `linear-gradient(135deg, ${selectedWeapon.color}10, ${selectedWeapon.color}05)`
                  }}>
                    <Crosshair className="w-16 h-16" style={{ color: selectedWeapon.color + '40' }} />
                  </div>

                  {/* Stats */}
                  <div className="space-y-3">
                    <StatBar label="DAMAGE" value={selectedWeapon.damage} color={selectedWeapon.color} />
                    <StatBar label="FIRE RATE" value={selectedWeapon.fireRate} color={selectedWeapon.color} />
                    <StatBar label="ACCURACY" value={selectedWeapon.accuracy} color={selectedWeapon.color} />
                    <StatBar label="RANGE" value={selectedWeapon.range} color={selectedWeapon.color} />
                    <StatBar label="MOBILITY" value={selectedWeapon.mobility} color={selectedWeapon.color} />
                  </div>
                </div>
              </div>

              {/* Attachments */}
              <div className="glass-panel rounded-xl p-5">
                <h3 className="text-sm font-heading font-bold text-white tracking-wider mb-4 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-aegis-red" />
                  ATTACHMENTS
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {attachmentSlots.map((slot) => (
                    <div
                      key={slot.name}
                      className="glass-panel rounded-lg p-3 cursor-pointer hover:border-aegis-red/30 transition-all"
                    >
                      <div className="text-[9px] font-mono text-aegis-light tracking-widest mb-1">{slot.name}</div>
                      <div className="text-xs font-heading font-semibold text-white">{slot.equipped}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary flex-1 py-3 rounded-lg flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  EQUIP WEAPON
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="glass-panel flex-1 py-3 rounded-lg flex items-center justify-center gap-2 text-sm text-aegis-light hover:text-white hover:border-aegis-red/30 transition-all cursor-pointer"
                >
                  <Target className="w-4 h-4" />
                  TEST IN RANGE
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

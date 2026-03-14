import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Star, Clock, Tag, ChevronRight, Gem, Coins, Sparkles } from 'lucide-react'

type TabId = 'featured' | 'weapons' | 'operators' | 'bundles' | 'flags'

const tabs: { id: TabId; label: string }[] = [
  { id: 'featured', label: 'FEATURED' },
  { id: 'weapons', label: 'WEAPONS' },
  { id: 'operators', label: 'OPERATORS' },
  { id: 'bundles', label: 'BUNDLES' },
  { id: 'flags', label: 'FLAGS' },
]

const rarityColors: Record<string, string> = {
  Common: '#9e9e9e',
  Rare: '#42a5f5',
  Epic: '#9c27b0',
  Legendary: '#d4a853',
  Mythic: '#e63946',
}

const featuredItems = [
  { name: 'FROSTBITE MK-IV', type: 'AK-103 Blueprint', rarity: 'Legendary', price: 1200, currency: 'diamonds', image: 'linear-gradient(135deg, #1a3a5c, #4fc3f7)' },
  { name: 'SHADOW OPERATOR', type: 'Character Outfit', rarity: 'Epic', price: 800, currency: 'diamonds', image: 'linear-gradient(135deg, #2a1a3c, #9c27b0)' },
  { name: 'CRIMSON EDGE', type: 'M4A1 Skin', rarity: 'Legendary', price: 1500, currency: 'diamonds', image: 'linear-gradient(135deg, #3c1a1a, #e63946)' },
  { name: 'TACTICAL WOLF', type: 'Emote', rarity: 'Rare', price: 400, currency: 'diamonds', image: 'linear-gradient(135deg, #1a3c2a, #4caf50)' },
  { name: 'DESERT STORM', type: 'SCAR-L Skin', rarity: 'Epic', price: 900, currency: 'diamonds', image: 'linear-gradient(135deg, #3c2a1a, #ff8a65)' },
  { name: 'PHANTOM MASK', type: 'Headgear', rarity: 'Rare', price: 5000, currency: 'coins', image: 'linear-gradient(135deg, #1a2a3c, #546e7a)' },
  { name: 'EMBER GLOW', type: 'Kill Effect', rarity: 'Mythic', price: 2500, currency: 'diamonds', image: 'linear-gradient(135deg, #3c1a0a, #ff6d00)' },
  { name: 'ICE SHARD', type: 'AWM Skin', rarity: 'Legendary', price: 1800, currency: 'diamonds', image: 'linear-gradient(135deg, #0a2a3c, #00bcd4)' },
]

const bundleItems = [
  { name: 'FROSTLINE OPERATOR PACK', items: 4, price: 2500, originalPrice: 4000, currency: 'diamonds', image: 'linear-gradient(135deg, #0d2a4a, #1e88e5)' },
  { name: 'SEASON 1 STARTER BUNDLE', items: 6, price: 1500, originalPrice: 3000, currency: 'diamonds', image: 'linear-gradient(135deg, #2a0d1a, #e63946)' },
]

export default function StorePage() {
  const [activeTab, setActiveTab] = useState<TabId>('featured')

  return (
    <div className="min-h-full p-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <ShoppingBag className="w-5 h-5 text-aegis-red" />
          <span className="text-xs font-heading font-bold tracking-widest text-aegis-red uppercase">MARKETPLACE</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-display font-black text-white tracking-wider">STORE</h1>
          <div className="flex items-center gap-4">
            <div className="glass-panel rounded-lg px-4 py-2 flex items-center gap-2">
              <Coins className="w-4 h-4 text-aegis-gold" />
              <span className="text-sm font-display font-bold text-aegis-gold">24,500</span>
            </div>
            <div className="glass-panel rounded-lg px-4 py-2 flex items-center gap-2">
              <Gem className="w-4 h-4 text-aegis-cyan" />
              <span className="text-sm font-display font-bold text-aegis-cyan">3,200</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-6 border-b border-aegis-gray/30 pb-px">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 text-xs font-heading font-bold tracking-wider transition-all relative cursor-pointer ${
              activeTab === tab.id ? 'text-white' : 'text-aegis-light hover:text-white'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div layoutId="storeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-aegis-red" />
            )}
          </button>
        ))}
      </div>

      {/* Featured Banner */}
      {activeTab === 'featured' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-xl p-6 mb-6 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(230,57,70,0.15), rgba(13,27,42,0.8))' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10" style={{
            background: 'radial-gradient(circle, #e63946, transparent 70%)'
          }} />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-aegis-gold" />
                <span className="text-[10px] font-mono text-aegis-gold tracking-widest">LIMITED TIME OFFER</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white tracking-wider mb-1">FROSTLINE COLLECTION</h2>
              <p className="text-sm text-aegis-light mb-3">Exclusive Season 1 items. Available for 6 days only.</p>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-aegis-red" />
                <span className="text-xs text-aegis-red font-mono">ENDS IN 6D 14H 22M</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary px-6 py-3 rounded-lg text-sm cursor-pointer"
            >
              VIEW COLLECTION
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {featuredItems.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass-panel rounded-xl overflow-hidden cursor-pointer group hover:border-aegis-red/30 transition-all"
          >
            <div className="h-36 relative" style={{ background: item.image }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <Star className="w-8 h-8 text-white/20 group-hover:text-white/40 transition-colors" />
              </div>
              <div className="absolute top-2 left-2">
                <span
                  className="text-[9px] font-bold px-2 py-0.5 rounded tracking-wider text-white"
                  style={{ backgroundColor: rarityColors[item.rarity] + 'cc' }}
                >
                  {item.rarity.toUpperCase()}
                </span>
              </div>
            </div>
            <div className="p-3">
              <h3 className="text-xs font-display font-bold text-white tracking-wider mb-0.5">{item.name}</h3>
              <p className="text-[10px] text-aegis-light mb-2">{item.type}</p>
              <div className="flex items-center gap-1.5">
                {item.currency === 'diamonds' ? (
                  <Gem className="w-3 h-3 text-aegis-cyan" />
                ) : (
                  <Coins className="w-3 h-3 text-aegis-gold" />
                )}
                <span className={`text-xs font-display font-bold ${item.currency === 'diamonds' ? 'text-aegis-cyan' : 'text-aegis-gold'}`}>
                  {item.price.toLocaleString()}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bundles Section */}
      {activeTab === 'featured' && (
        <div className="mt-8">
          <h2 className="text-lg font-heading font-bold text-white tracking-wider flex items-center gap-2 mb-4">
            <Tag className="w-4 h-4 text-aegis-gold" />
            BUNDLES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bundleItems.map((bundle, i) => (
              <motion.div
                key={bundle.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="glass-panel rounded-xl p-5 cursor-pointer hover:border-aegis-gold/30 transition-all relative overflow-hidden"
                style={{ background: bundle.image }}
              >
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative z-10">
                  <div className="text-[10px] text-aegis-gold font-mono tracking-wider mb-1">BUNDLE — {bundle.items} ITEMS</div>
                  <h3 className="text-lg font-display font-bold text-white tracking-wider mb-3">{bundle.name}</h3>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <Gem className="w-4 h-4 text-aegis-cyan" />
                      <span className="text-base font-display font-bold text-aegis-cyan">{bundle.price.toLocaleString()}</span>
                    </div>
                    <span className="text-xs text-aegis-light line-through">{bundle.originalPrice.toLocaleString()}</span>
                    <span className="text-[10px] font-bold text-aegis-green bg-aegis-green/20 px-2 py-0.5 rounded">
                      {Math.round((1 - bundle.price / bundle.originalPrice) * 100)}% OFF
                    </span>
                  </div>
                </div>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

import { motion } from 'framer-motion'
import { Bell, MessageSquare, Gift, ChevronDown, UserCircle } from 'lucide-react'

export default function TopBar() {
  return (
    <div className="h-16 flex items-center justify-between px-6 bg-aegis-darker/60 backdrop-blur-xl border-b border-aegis-gray/20 relative z-20">
      {/* Left - Game Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-aegis-green animate-pulse" />
          <span className="text-xs font-heading font-semibold text-aegis-green tracking-wider uppercase">Online</span>
        </div>
        <div className="w-px h-6 bg-aegis-gray/40" />
        <span className="text-xs text-aegis-light font-mono">SEASON 1 — OPERATION FROSTLINE</span>
      </div>

      {/* Center - Empty or can be used for breadcrumb */}
      <div />

      {/* Right - User actions */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-lg hover:bg-aegis-steel/50 transition-colors cursor-pointer"
        >
          <Bell className="w-4.5 h-4.5 text-aegis-light" />
          <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-aegis-red" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-lg hover:bg-aegis-steel/50 transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4.5 h-4.5 text-aegis-light" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-lg hover:bg-aegis-steel/50 transition-colors cursor-pointer"
        >
          <Gift className="w-4.5 h-4.5 text-aegis-gold" />
        </motion.button>

        <div className="w-px h-6 bg-aegis-gray/40 mx-1" />

        {/* User Profile */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-aegis-steel/50 transition-colors cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-aegis-red to-aegis-red-dark flex items-center justify-center">
            <UserCircle className="w-5 h-5 text-white" />
          </div>
          <div className="text-left">
            <div className="text-xs font-heading font-bold text-white tracking-wide">SHADOW-9</div>
            <div className="text-[10px] text-aegis-gold font-mono">DIAMOND III</div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-aegis-light ml-1" />
        </motion.button>
      </div>
    </div>
  )
}

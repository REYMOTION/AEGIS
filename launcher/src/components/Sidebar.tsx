import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Home, Gamepad2, ShoppingBag, Trophy, Crosshair,
  User, Settings, Shield, Volume2, Wifi
} from 'lucide-react'

interface SidebarProps {
  currentPage: string
  setCurrentPage: (page: string) => void
}

const navItems = [
  { id: 'home', label: 'HOME', icon: Home, path: '/' },
  { id: 'play', label: 'PLAY', icon: Gamepad2, path: '/play' },
  { id: 'store', label: 'STORE', icon: ShoppingBag, path: '/store' },
  { id: 'battlepass', label: 'BATTLE PASS', icon: Trophy, path: '/battlepass' },
  { id: 'armory', label: 'ARMORY', icon: Crosshair, path: '/armory' },
  { id: 'profile', label: 'PROFILE', icon: User, path: '/profile' },
  { id: 'settings', label: 'SETTINGS', icon: Settings, path: '/settings' },
]

export default function Sidebar({ currentPage, setCurrentPage }: SidebarProps) {
  const navigate = useNavigate()

  return (
    <div className="w-20 hover:w-56 transition-all duration-300 ease-in-out group/sidebar h-full flex flex-col bg-aegis-darker/90 backdrop-blur-xl border-r border-aegis-gray/30 z-30 relative overflow-hidden">
      {/* Logo area */}
      <div className="h-16 flex items-center justify-center border-b border-aegis-gray/30 relative">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-aegis-red shrink-0" strokeWidth={2.5} />
          <span className="font-display text-lg font-bold text-white opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300 whitespace-nowrap tracking-wider">
            AEGIS
          </span>
        </div>
        {/* Red accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aegis-red/50 to-transparent" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = currentPage === item.id
          const Icon = item.icon
          return (
            <motion.button
              key={item.id}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setCurrentPage(item.id)
                navigate(item.path)
              }}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-aegis-red/15 text-white'
                  : 'text-aegis-light hover:bg-aegis-steel/50 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-aegis-red rounded-r-full"
                />
              )}
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-aegis-red' : ''}`} />
              <span className="font-heading font-semibold text-sm tracking-wider opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                {item.label}
              </span>
            </motion.button>
          )
        })}
      </nav>

      {/* Bottom status */}
      <div className="p-3 border-t border-aegis-gray/30">
        <div className="flex items-center justify-center gap-2">
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5 text-aegis-green shrink-0" />
            <span className="text-xs text-aegis-green font-mono opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              32ms
            </span>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Volume2 className="w-3.5 h-3.5 text-aegis-light shrink-0" />
          <div className="w-12 h-1 bg-aegis-gray rounded-full opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300">
            <div className="w-8 h-full bg-aegis-light rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}

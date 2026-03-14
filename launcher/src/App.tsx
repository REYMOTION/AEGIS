import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import ParticleBackground from './components/ParticleBackground'
import HomePage from './pages/HomePage'
import PlayPage from './pages/PlayPage'
import StorePage from './pages/StorePage'
import BattlePassPage from './pages/BattlePassPage'
import ArmoryPage from './pages/ArmoryPage'
import ProfilePage from './pages/ProfilePage'
import SettingsPage from './pages/SettingsPage'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-aegis-darker relative">
      <ParticleBackground />
      
      {/* Scan line effect */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-3">
        <div className="w-full h-px bg-aegis-cyan/20" style={{
          animation: 'scan-line 8s linear infinite'
        }} />
      </div>

      {/* Vignette */}
      <div className="fixed inset-0 pointer-events-none z-40"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(6,10,18,0.8) 100%)'
        }}
      />

      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <TopBar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/play" element={<PlayPage />} />
            <Route path="/store" element={<StorePage />} />
            <Route path="/battlepass" element={<BattlePassPage />} />
            <Route path="/armory" element={<ArmoryPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App

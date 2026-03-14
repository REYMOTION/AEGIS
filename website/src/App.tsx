import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Operations from './components/Operations'
import Weapons from './components/Weapons'
import GameModes from './components/GameModes'
import ARHS from './components/ARHS'
import AntiCheat from './components/AntiCheat'
import BattlePass from './components/BattlePass'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-aegis-dark min-h-screen font-body">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Operations />
      <Weapons />
      <GameModes />
      <ARHS />
      <AntiCheat />
      <BattlePass />
      <Footer />
    </div>
  )
}

export default App

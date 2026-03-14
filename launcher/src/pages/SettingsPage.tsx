import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Monitor, Volume2, Gamepad2, Globe, User, ChevronRight, Save, RotateCcw } from 'lucide-react'

type SettingsTab = 'graphics' | 'audio' | 'controls' | 'language' | 'account'

const settingsTabs: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
  { id: 'graphics', label: 'GRAPHICS', icon: Monitor },
  { id: 'audio', label: 'AUDIO', icon: Volume2 },
  { id: 'controls', label: 'CONTROLS', icon: Gamepad2 },
  { id: 'language', label: 'LANGUAGE', icon: Globe },
  { id: 'account', label: 'ACCOUNT', icon: User },
]

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`w-10 h-5 rounded-full relative transition-colors cursor-pointer ${
        enabled ? 'bg-aegis-red' : 'bg-aegis-gray'
      }`}
    >
      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
        enabled ? 'left-5.5 translate-x-0' : 'left-0.5'
      }`} style={enabled ? { left: '22px' } : { left: '2px' }} />
    </button>
  )
}

function Slider({ value, label, suffix }: { value: number; label: string; suffix?: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-aegis-gray/20">
      <span className="text-xs font-heading font-semibold text-white">{label}</span>
      <div className="flex items-center gap-3">
        <div className="w-40 h-1.5 bg-aegis-gray/50 rounded-full overflow-hidden">
          <div className="h-full rounded-full bg-aegis-red" style={{ width: `${value}%` }} />
        </div>
        <span className="text-xs font-mono text-aegis-light w-12 text-right">{value}{suffix || '%'}</span>
      </div>
    </div>
  )
}

function SettingRow({ label, value, hasArrow }: { label: string; value: string; hasArrow?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-aegis-gray/20 cursor-pointer hover:bg-aegis-steel/10 transition-colors px-1 -mx-1 rounded">
      <span className="text-xs font-heading font-semibold text-white">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-xs text-aegis-light font-mono">{value}</span>
        {hasArrow && <ChevronRight className="w-3.5 h-3.5 text-aegis-gray" />}
      </div>
    </div>
  )
}

function ToggleRow({ label, enabled, onChange }: { label: string; enabled: boolean; onChange: () => void }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-aegis-gray/20">
      <span className="text-xs font-heading font-semibold text-white">{label}</span>
      <Toggle enabled={enabled} onChange={onChange} />
    </div>
  )
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('graphics')
  const [vsync, setVsync] = useState(true)
  const [antiAlias, setAntiAlias] = useState(true)
  const [motionBlur, setMotionBlur] = useState(false)
  const [hdr, setHdr] = useState(true)
  const [rayTracing, setRayTracing] = useState(false)
  const [voiceChat, setVoiceChat] = useState(true)
  const [pushToTalk, setPushToTalk] = useState(true)
  const [hitMarker, setHitMarker] = useState(true)
  const [aimAssist, setAimAssist] = useState(false)
  const [crosshairCustom, setCrosshairCustom] = useState(true)

  return (
    <div className="min-h-full p-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Settings className="w-5 h-5 text-aegis-red" />
          <span className="text-xs font-heading font-bold tracking-widest text-aegis-red uppercase">CONFIGURATION</span>
        </div>
        <h1 className="text-4xl font-display font-black text-white tracking-wider">SETTINGS</h1>
      </motion.div>

      <div className="grid grid-cols-12 gap-6">
        {/* Settings Sidebar */}
        <div className="col-span-12 lg:col-span-3">
          <div className="space-y-1">
            {settingsTabs.map((tab) => {
              const Icon = tab.icon
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-aegis-red/10 border border-aegis-red/30 text-white'
                      : 'text-aegis-light hover:text-white hover:bg-aegis-steel/30'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-aegis-red' : ''}`} />
                  <span className="text-xs font-heading font-bold tracking-wider">{tab.label}</span>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Settings Content */}
        <div className="col-span-12 lg:col-span-9">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="glass-panel rounded-xl p-6"
          >
            {activeTab === 'graphics' && (
              <div>
                <h2 className="text-lg font-heading font-bold text-white tracking-wider mb-5 flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-aegis-red" />
                  GRAPHICS SETTINGS
                </h2>
                <SettingRow label="Resolution" value="1920 x 1080" hasArrow />
                <SettingRow label="Display Mode" value="Fullscreen" hasArrow />
                <SettingRow label="Quality Preset" value="Ultra" hasArrow />
                <SettingRow label="Texture Quality" value="Ultra" hasArrow />
                <SettingRow label="Shadow Quality" value="High" hasArrow />
                <SettingRow label="Effects Quality" value="Ultra" hasArrow />
                <SettingRow label="View Distance" value="Ultra" hasArrow />
                <SettingRow label="Anti-Aliasing Method" value="TAA" hasArrow />
                <Slider label="Render Scale" value={100} suffix="%" />
                <Slider label="Brightness" value={50} />
                <Slider label="Field of View" value={90} suffix="°" />
                <Slider label="FPS Limit" value={144} suffix=" fps" />
                <ToggleRow label="V-Sync" enabled={vsync} onChange={() => setVsync(!vsync)} />
                <ToggleRow label="Anti-Aliasing" enabled={antiAlias} onChange={() => setAntiAlias(!antiAlias)} />
                <ToggleRow label="Motion Blur" enabled={motionBlur} onChange={() => setMotionBlur(!motionBlur)} />
                <ToggleRow label="HDR" enabled={hdr} onChange={() => setHdr(!hdr)} />
                <ToggleRow label="Ray Tracing" enabled={rayTracing} onChange={() => setRayTracing(!rayTracing)} />
              </div>
            )}

            {activeTab === 'audio' && (
              <div>
                <h2 className="text-lg font-heading font-bold text-white tracking-wider mb-5 flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-aegis-red" />
                  AUDIO SETTINGS
                </h2>
                <Slider label="Master Volume" value={80} />
                <Slider label="SFX Volume" value={90} />
                <Slider label="Music Volume" value={60} />
                <Slider label="Voice Chat Volume" value={75} />
                <Slider label="UI Sounds" value={50} />
                <SettingRow label="Audio Output" value="Stereo" hasArrow />
                <SettingRow label="Audio Quality" value="High (48kHz)" hasArrow />
                <SettingRow label="Microphone Device" value="Default" hasArrow />
                <ToggleRow label="Voice Chat" enabled={voiceChat} onChange={() => setVoiceChat(!voiceChat)} />
                <ToggleRow label="Push to Talk" enabled={pushToTalk} onChange={() => setPushToTalk(!pushToTalk)} />
                <ToggleRow label="Hit Marker Sound" enabled={hitMarker} onChange={() => setHitMarker(!hitMarker)} />
              </div>
            )}

            {activeTab === 'controls' && (
              <div>
                <h2 className="text-lg font-heading font-bold text-white tracking-wider mb-5 flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4 text-aegis-red" />
                  CONTROL SETTINGS
                </h2>
                <Slider label="Mouse Sensitivity" value={45} />
                <Slider label="ADS Sensitivity" value={35} />
                <Slider label="Scope Sensitivity" value={30} />
                <ToggleRow label="Aim Assist (Controller)" enabled={aimAssist} onChange={() => setAimAssist(!aimAssist)} />
                <ToggleRow label="Custom Crosshair" enabled={crosshairCustom} onChange={() => setCrosshairCustom(!crosshairCustom)} />
                <div className="mt-4 mb-2 text-xs font-heading font-bold text-aegis-light tracking-wider">KEY BINDINGS</div>
                <SettingRow label="Move Forward" value="W" hasArrow />
                <SettingRow label="Move Backward" value="S" hasArrow />
                <SettingRow label="Move Left" value="A" hasArrow />
                <SettingRow label="Move Right" value="D" hasArrow />
                <SettingRow label="Jump" value="SPACE" hasArrow />
                <SettingRow label="Crouch" value="C" hasArrow />
                <SettingRow label="Prone" value="Z" hasArrow />
                <SettingRow label="Sprint" value="L-SHIFT" hasArrow />
                <SettingRow label="Reload" value="R" hasArrow />
                <SettingRow label="Interact" value="F" hasArrow />
                <SettingRow label="Tactical Ability" value="Q" hasArrow />
                <SettingRow label="Ultimate Ability" value="E" hasArrow />
                <SettingRow label="Melee" value="V" hasArrow />
                <SettingRow label="Map" value="M" hasArrow />
                <SettingRow label="Scoreboard" value="TAB" hasArrow />
              </div>
            )}

            {activeTab === 'language' && (
              <div>
                <h2 className="text-lg font-heading font-bold text-white tracking-wider mb-5 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-aegis-red" />
                  LANGUAGE & REGION
                </h2>
                <SettingRow label="Game Language" value="English" hasArrow />
                <SettingRow label="Voice Language" value="English" hasArrow />
                <SettingRow label="Subtitle Language" value="English" hasArrow />
                <SettingRow label="Region" value="Auto-Detect" hasArrow />
                <SettingRow label="Server Preference" value="Lowest Ping" hasArrow />
                <div className="mt-6 p-4 rounded-lg bg-aegis-steel/20 border border-aegis-gray/20">
                  <h3 className="text-xs font-heading font-bold text-white tracking-wider mb-2">AVAILABLE LANGUAGES</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {['English', 'Arabic', 'French', 'German', 'Spanish', 'Portuguese', 'Japanese', 'Korean', 'Chinese (Simplified)', 'Russian', 'Turkish', 'Italian'].map(lang => (
                      <div key={lang} className={`text-[11px] py-1.5 px-3 rounded cursor-pointer transition-all ${
                        lang === 'English' ? 'bg-aegis-red/20 text-aegis-red border border-aegis-red/30' : 'text-aegis-light hover:text-white hover:bg-aegis-steel/30'
                      }`}>
                        {lang}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div>
                <h2 className="text-lg font-heading font-bold text-white tracking-wider mb-5 flex items-center gap-2">
                  <User className="w-4 h-4 text-aegis-red" />
                  ACCOUNT SETTINGS
                </h2>
                <SettingRow label="Username" value="GHOST_REAPER" hasArrow />
                <SettingRow label="Email" value="g***r@email.com" hasArrow />
                <SettingRow label="Linked Accounts" value="Steam, Discord" hasArrow />
                <SettingRow label="Two-Factor Auth" value="Enabled" hasArrow />
                <SettingRow label="Privacy" value="Friends Only" hasArrow />
                <SettingRow label="Data Management" value="View / Export" hasArrow />
                <div className="mt-6 p-4 rounded-lg bg-aegis-steel/20 border border-aegis-gray/20">
                  <h3 className="text-xs font-heading font-bold text-white tracking-wider mb-2">AEGIS SHIELD (Anti-Cheat)</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-aegis-green" />
                    <span className="text-xs text-aegis-green font-heading font-semibold">ACTIVE — No Violations</span>
                  </div>
                  <p className="text-[10px] text-aegis-light leading-relaxed">
                    AEGIS Shield monitors game integrity in real-time. 
                    Your account is in good standing with zero violations detected.
                  </p>
                </div>
                <div className="mt-4 p-4 rounded-lg bg-aegis-steel/20 border border-aegis-gray/20">
                  <h3 className="text-xs font-heading font-bold text-white tracking-wider mb-2">A.R.H.S — AUTO REPLAY HIGHLIGHT SYSTEM</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-aegis-blue" />
                    <span className="text-xs text-aegis-blue font-heading font-semibold">ENABLED — AI Processing Active</span>
                  </div>
                  <p className="text-[10px] text-aegis-light leading-relaxed">
                    AI-powered highlight generation captures your best moments automatically. 
                    Clips are saved to your profile and can be shared or exported.
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 mt-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 rounded-lg glass-panel text-aegis-light hover:text-white transition-all flex items-center gap-2 text-xs font-heading font-bold tracking-wider cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              RESET DEFAULTS
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary px-6 py-2.5 rounded-lg flex items-center gap-2 text-xs cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              SAVE CHANGES
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}

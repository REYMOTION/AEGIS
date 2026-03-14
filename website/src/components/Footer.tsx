import { Shield, Youtube, Instagram, Twitter, MessageCircle } from 'lucide-react';

const footerLinks = [
  {
    title: 'GAME',
    links: [
      { name: 'Features', href: '#features' },
      { name: 'Operations', href: '#operations' },
      { name: 'Arsenal', href: '#weapons' },
      { name: 'Game Modes', href: '#modes' },
      { name: 'Battle Pass', href: '#' },
    ],
  },
  {
    title: 'TECHNOLOGY',
    links: [
      { name: 'A.R.H.S Engine', href: '#arhs' },
      { name: 'HyperSecure AC', href: '#anticheat' },
      { name: 'AI Systems', href: '#' },
      { name: 'Server Infrastructure', href: '#' },
      { name: 'Replay System', href: '#' },
    ],
  },
  {
    title: 'COMMUNITY',
    links: [
      { name: 'Discord', href: '#' },
      { name: 'YouTube', href: '#' },
      { name: 'TikTok', href: '#' },
      { name: 'Instagram', href: '#' },
      { name: 'X / Twitter', href: '#' },
    ],
  },
  {
    title: 'SUPPORT',
    links: [
      { name: 'Help Center', href: '#' },
      { name: 'Report Bug', href: '#' },
      { name: 'Anti-Cheat FAQ', href: '#' },
      { name: 'Appeal System', href: '#' },
      { name: 'Contact', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-aegis-dark border-t border-aegis-steel/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-7 h-7 text-aegis-cyan" />
              <span className="font-heading text-xl font-bold tracking-widest text-white">AEGIS</span>
            </div>
            <p className="text-sm text-aegis-light/40 leading-relaxed mb-6 max-w-xs">
              The most powerful tactical FPS ever built. Realistic combat, AI-driven content,
              and a competitive ecosystem that grows automatically.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: Youtube, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: MessageCircle, href: '#' },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    className="w-9 h-9 rounded-lg bg-aegis-steel/20 flex items-center justify-center text-aegis-light/40 hover:text-aegis-cyan hover:bg-aegis-cyan/10 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading font-bold text-sm tracking-widest text-aegis-light/60 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-aegis-light/30 hover:text-aegis-cyan transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-aegis-steel/20 to-transparent" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-aegis-light/20">
            &copy; {new Date().getFullYear()} REY GAMES. All rights reserved. AEGIS is a trademark of REY GAMES.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-aegis-light/20 hover:text-aegis-light/40 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-aegis-light/20 hover:text-aegis-light/40 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-aegis-light/20 hover:text-aegis-light/40 transition-colors">
              EULA
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

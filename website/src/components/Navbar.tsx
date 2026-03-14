import { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Features', href: '#features' },
  { name: 'Operations', href: '#operations' },
  { name: 'Arsenal', href: '#weapons' },
  { name: 'Modes', href: '#modes' },
  { name: 'A.R.H.S', href: '#arhs' },
  { name: 'Security', href: '#anticheat' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-aegis-dark/95 backdrop-blur-md border-b border-aegis-cyan/10 shadow-lg shadow-aegis-cyan/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <Shield className="w-8 h-8 text-aegis-cyan group-hover:text-aegis-red transition-colors duration-300" />
            <span className="font-heading text-2xl font-bold tracking-widest text-white">
              AEGIS
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative px-3 py-2 text-sm font-medium text-aegis-light hover:text-white transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-aegis-cyan group-hover:w-4/5 transition-all duration-300" />
              </a>
            ))}
            <a
              href="#modes"
              className="ml-4 px-5 py-2 bg-aegis-red hover:bg-aegis-redlight text-white text-sm font-bold tracking-wider rounded transition-all duration-300 hover:shadow-lg hover:shadow-aegis-red/30"
            >
              PLAY NOW
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-aegis-dark/98 backdrop-blur-lg border-t border-aegis-cyan/10 px-4 py-6 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-aegis-light hover:text-white hover:bg-aegis-steel/50 rounded transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#modes"
            onClick={() => setMobileOpen(false)}
            className="block mt-4 mx-4 px-5 py-3 bg-aegis-red hover:bg-aegis-redlight text-white text-center font-bold tracking-wider rounded transition-all duration-300"
          >
            PLAY NOW
          </a>
        </div>
      </div>
    </nav>
  );
}

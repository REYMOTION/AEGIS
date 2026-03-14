/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			aegis: {
  				dark: '#0a0a0f',
  				navy: '#0a1628',
  				steel: '#1a2332',
  				gray: '#2a3442',
  				light: '#8899aa',
  				red: '#c0392b',
  				redlight: '#e74c3c',
  				cyan: '#00d4ff',
  				cyandark: '#0099bb',
  				gold: '#f39c12',
  			}
  		},
  		fontFamily: {
  			heading: ['Rajdhani', 'sans-serif'],
  			body: ['Inter', 'sans-serif'],
  		},
  		animation: {
  			'fade-in': 'fadeIn 0.8s ease-out forwards',
  			'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
  			'fade-in-left': 'fadeInLeft 0.8s ease-out forwards',
  			'fade-in-right': 'fadeInRight 0.8s ease-out forwards',
  			'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
  			'scan-line': 'scanLine 3s linear infinite',
  			'float': 'float 6s ease-in-out infinite',
  		},
  		keyframes: {
  			fadeIn: {
  				'0%': { opacity: '0' },
  				'100%': { opacity: '1' },
  			},
  			fadeInUp: {
  				'0%': { opacity: '0', transform: 'translateY(30px)' },
  				'100%': { opacity: '1', transform: 'translateY(0)' },
  			},
  			fadeInLeft: {
  				'0%': { opacity: '0', transform: 'translateX(-30px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' },
  			},
  			fadeInRight: {
  				'0%': { opacity: '0', transform: 'translateX(30px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' },
  			},
  			pulseGlow: {
  				'0%, 100%': { boxShadow: '0 0 5px rgba(0, 212, 255, 0.3)' },
  				'50%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.6)' },
  			},
  			scanLine: {
  				'0%': { transform: 'translateY(-100%)' },
  				'100%': { transform: 'translateY(100%)' },
  			},
  			float: {
  				'0%, 100%': { transform: 'translateY(0px)' },
  				'50%': { transform: 'translateY(-10px)' },
  			},
  		}
  	}
  },
  plugins: [import("tailwindcss-animate")],
}


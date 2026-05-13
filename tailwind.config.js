/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'electric-blue': '#2563EB',
        'cyan-glow': '#06B6D4',
        'deep-graphite': '#0A0A0A',
        'soft-silver': '#F5F7FA',
        'purple-ai': '#8B5CF6',
        'neural-blue': '#1e40af',
        'holographic-cyan': '#0891b2',
        'intelligence-purple': '#7c3aed',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'space-grotesk': ['Space Grotesk', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.5rem, 8vw, 5rem)', 'clamp(3rem, 10vw, 6rem)', 'clamp(3.5rem, 12vw, 7rem)', 'clamp(4rem, 14vw, 8rem)'],
        'massive': ['clamp(1rem, 4vw, 2rem)', 'clamp(1.5rem, 6vw, 3rem)', 'clamp(2rem, 8vw, 4rem)', 'clamp(3rem, 12vw, 6rem)'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '92': '23rem',
        '96': '24rem',
        '100': '25rem',
        '104': '26rem',
        '108': '27rem',
        '112': '28rem',
        '116': '29rem',
        '120': '30rem',
        '124': '31rem',
        '128': '32rem',
        '132': '33rem',
        '136': '34rem',
        '140': '35rem',
        '144': '36rem',
        '148': '37rem',
        '152': '38rem',
        '156': '39rem',
        '160': '40rem',
        '164': '41rem',
        '168': '42rem',
        '172': '43rem',
        '176': '44rem',
        '180': '45rem',
        '184': '46rem',
        '188': '47rem',
        '192': '48rem',
        '196': '49rem',
        '200': '50rem',
      },
      animation: {
        'float-advanced': 'floatAdvanced 8s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'neural-grid': 'neuralGrid 20s linear infinite',
        'holographic': 'holographic 8s ease infinite',
        'text-gradient': 'textGradient 3s ease infinite',
        'particle-float': 'particleFloat 15s infinite linear',
        'shimmer': 'shimmer 2s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'magnetic': 'magnetic 0.3s ease-out',
        'liquid-button': 'liquidButton 0.5s ease-out',
        'glass-morph': 'glassMorph 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        floatAdvanced: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '25%': { transform: 'translateY(-15px) rotate(1deg)' },
          '50%': { transform: 'translateY(-25px) rotate(0deg)' },
          '75%': { transform: 'translateY(-15px) rotate(-1deg)' },
        },
        glowPulse: {
          '0%, 100%': { 
            boxShadow: '0 0 30px rgba(37, 99, 235, 0.5), 0 0 60px rgba(37, 99, 235, 0.3), 0 0 90px rgba(37, 99, 235, 0.1)' 
          },
          '50%': { 
            boxShadow: '0 0 50px rgba(37, 99, 235, 0.8), 0 0 100px rgba(37, 99, 235, 0.5), 0 0 150px rgba(37, 99, 235, 0.2)' 
          },
        },
        neuralGrid: {
          '0%': { backgroundPosition: '-1px -1px' },
          '100%': { backgroundPosition: '-61px -61px' },
        },
        holographic: {
          '0%': { backgroundPosition: '0% 50%' },
          '25%': { backgroundPosition: '50% 25%' },
          '50%': { backgroundPosition: '100% 50%' },
          '75%': { backgroundPosition: '50% 75%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        textGradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        particleFloat: {
          '0%': { transform: 'translateY(100vh) rotate(0deg) scale(0)', opacity: '0' },
          '10%': { transform: 'translateY(80vh) rotate(36deg) scale(1)', opacity: '0.8' },
          '50%': { transform: 'translateY(40vh) rotate(180deg) scale(1.2)', opacity: '1' },
          '90%': { transform: 'translateY(10vh) rotate(324deg) scale(1)', opacity: '0.8' },
          '100%': { transform: 'translateY(-10vh) rotate(360deg) scale(0)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { 
            boxShadow: '0 0 30px rgba(37, 99, 235, 0.5), 0 0 60px rgba(37, 99, 235, 0.3), 0 0 90px rgba(37, 99, 235, 0.1)' 
          },
          '50%': { 
            boxShadow: '0 0 50px rgba(37, 99, 235, 0.8), 0 0 100px rgba(37, 99, 235, 0.5), 0 0 150px rgba(37, 99, 235, 0.2)' 
          },
        },
        magnetic: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' },
        },
        liquidButton: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1)' },
        },
        glassMorph: {
          '0%': { transform: 'translateY(0) scale(1)' },
          '100%': { transform: 'translateY(-8px) scale(1.02)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        'glass-hover': '0 20px 40px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
        'neural': '0 0 40px rgba(37, 99, 235, 0.4), 0 0 80px rgba(37, 99, 235, 0.2), inset 0 0 20px rgba(37, 99, 235, 0.1)',
        'holographic': '0 0 60px rgba(139, 92, 246, 0.3), 0 0 120px rgba(139, 92, 246, 0.15)',
        'premium': '0 20px 40px rgba(37, 99, 235, 0.3)',
        'premium-hover': '0 30px 60px rgba(37, 99, 235, 0.4)',
      },
      backgroundImage: {
        'neural-gradient': 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(6, 182, 212, 0.1) 50%, rgba(139, 92, 246, 0.1) 100%)',
        'holographic-gradient': 'linear-gradient(45deg, rgba(37, 99, 235, 0.08) 0%, rgba(6, 182, 212, 0.08) 20%, rgba(139, 92, 246, 0.08) 40%, rgba(37, 99, 235, 0.08) 60%, rgba(6, 182, 212, 0.08) 80%, rgba(37, 99, 235, 0.08) 100%)',
        'premium-gradient': 'linear-gradient(135deg, #2563EB, #06B6D4, #8B5CF6)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
      },
      backgroundSize: {
        'neural': '60px 60px',
        'holographic': '300% 300%',
        'gradient': '200% 200%',
      },
      backgroundPosition: {
        'neural': '-1px -1px',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'elastic': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      transitionDuration: {
        'premium': '0.6s',
        'slow': '1s',
        'fast': '0.3s',
      },
    },
  },
  plugins: [],
}

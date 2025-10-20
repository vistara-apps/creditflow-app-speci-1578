/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        accent: 'hsl(45, 95%, 55%)',
        primary: 'hsl(280, 85%, 60%)',
        surface: 'hsl(240, 10%, 8%)',
        'surface-light': 'hsl(240, 10%, 12%)',
        border: 'hsl(240, 10%, 16%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
        'text-muted': 'hsl(0, 0%, 50%)',
        success: 'hsl(120, 85%, 50%)',
        warning: 'hsl(30, 85%, 55%)',
        danger: 'hsl(0, 85%, 55%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(280, 85%, 60%, 0.12)',
        'glow': '0 0 20px hsla(280, 85%, 60%, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terracota: {
          DEFAULT: '#BE5A24',
          light: '#D4784A',
          dark: '#9A3F10',
        },
        cafe: {
          DEFAULT: '#492A1E',
          light: '#6B3D2D',
          dark: '#2E1A12',
        },
        oliva: {
          DEFAULT: '#637526',
          light: '#7D9230',
          dark: '#4A5818',
        },
        crema: {
          DEFAULT: '#F5EDD9',
          light: '#FDF8EF',
          dark: '#EBE0C4',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'warm': '0 4px 24px rgba(73, 42, 30, 0.12)',
        'warm-lg': '0 8px 40px rgba(73, 42, 30, 0.18)',
        'warm-xl': '0 16px 60px rgba(73, 42, 30, 0.22)',
      },
    },
  },
  plugins: [],
}

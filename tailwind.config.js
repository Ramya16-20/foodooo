/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stage: '#0B0908',
        'text-primary': '#F3ECE2',
        'text-quiet': 'rgba(243, 236, 226, 0.55)',
        ember: '#E8432E',
        turmeric: '#E3A63E',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['General Sans', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'morph-slow': 'morph 12s ease-in-out infinite alternate',
      },
      keyframes: {
        morph: {
          '0%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 30% / 50% 60% 30% 60%' },
          '100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        }
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        walnut: {
          50: '#F8F3EA',
          100: '#EFE3D1',
          200: '#D8B989',
          500: '#8B5E34',
          700: '#4B2E1E',
          900: '#2B1D16'
        },
        beige: '#EADDC8',
        gold: '#C9A646',
        charcoal: '#171717',
        ink: '#231A15',
        surface: '#FFFDF8'
      },
      fontFamily: {
        heading: ['PlayfairDisplay_700Bold'],
        sans: ['PlusJakartaSans_400Regular'],
        medium: ['PlusJakartaSans_500Medium'],
        bold: ['PlusJakartaSans_700Bold']
      },
      boxShadow: {
        premium: '0px 12px 28px rgba(43, 29, 22, 0.12)'
      }
    }
  },
  plugins: []
};

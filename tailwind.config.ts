import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Warm trust palette. Navy stays the wordmark and the closing band.
        // Pine is the calm action color. Clay is the second role only.
        // Paper neutrals keep the page from feeling like a cold dashboard.
        primary: {
          50: '#F6F3EA',
          100: '#E6EBDD',
          200: '#D4E0D2',
          300: '#8FB8A8',
          400: '#4E8F7C',
          500: '#1F7364',
          600: '#14685C',
          700: '#0C4A44',
          800: '#1A3344',
          900: '#102430',
        },
        accent: {
          100: '#F8F1E8',
          400: '#C4844E',
          500: '#9A5418',
          600: '#8A4A32',
          700: '#7A4028',
        },
        neutral: {
          50: '#F7F4EF',
          100: '#F1EBE3',
          200: '#E6DFD4',
          300: '#D2C8BA',
          400: '#A89F93',
          500: '#665C54',
          600: '#5C534C',
          700: '#433E38',
          800: '#2C2824',
          900: '#1C1917',
          950: '#12100E',
        },
      },
    },
  },
  plugins: [],
};

export default config;

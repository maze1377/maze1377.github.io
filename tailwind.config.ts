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
        // Resume palette. Navy is the wordmark and dark bands.
        // Teal is buttons, links and numbers. Copper is the second role only.
        primary: {
          50: '#F3F8F8',
          100: '#D7EBEC',
          200: '#A9D4D6',
          300: '#6BB3B6',
          400: '#2F8C8F',
          500: '#0B6A6C',
          600: '#006F71',
          700: '#00585A',
          800: '#15334A',
          900: '#0E2436',
        },
        accent: {
          100: '#F8EFE6',
          400: '#C4844E',
          500: '#9A5418',
          600: '#8A4B22',
          700: '#7A3E16',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#cccccc',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
      },
    },
  },
  plugins: [],
};

export default config;

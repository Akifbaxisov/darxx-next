/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: ['class'],
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/styles/**/*.{css}'
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        sm: '475px',
        md: '925px',
        lg: '1440px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        newsreader: ['Newsreader', 'serif'],
      },
      colors: {
        txt: '#1B191B',
        'txt-40': '#A4A3A4',
        'txt-60': '#717172',
        'txt-80': '#494749',
        primary: '#B1924C',
        secondary: '#666',
        brend: '#B1924C',
        'brend-05': '#FBFAF6',
        'brend-20': '#E5DCC6',
        dark: '#19191B',
        'dark-05': 'rgba(25,25,27,0.05)',
        'dark-20': '#CBCAC6',
        'dark-60': '#757576',
        'page-color': '#00000040',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'caret-blink': 'caret-blink 1.25s ease-out infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out both',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'caret-blink': {
          '0%,70%,100%': { opacity: '1' },
          '20%,50%': { opacity: '0' },
        },
        'fade-in-up': {
          from: { opacity: 0, transform: 'translateY(10px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        box: '1px 4px 16px 0px rgba(0,0,0,0.15)',
      },
    },
    screens: {
      sm: '475px',
      md: '925px',
      lg: '1440px',
    },
  },
  plugins: [require('tailwindcss-animate')],
};

module.exports = config;

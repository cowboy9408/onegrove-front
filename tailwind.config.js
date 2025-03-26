/** @type {import('tailwindcss').Config} */
//추후 수정 예정 
module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      spacing: {
        headerHeight: '88px',
        headerHeightMo: '56px'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      },
      colors: {
        themeGreen: '#30AE56',
        themeBlack: '#111111',
        themeGray6: '#666666',
        themeGray9: '#999999',
        themeGrayE1: '#e1e1e1',
        themeGrayF2: '#f2f2f2',
        themeGrayF9: '#f9f9f9',
        themeWhite: '#ffffff',
        themeGreen4: 'rgba(48, 174, 86, 0.04)',
        themeGreen10: 'rgba(48, 174, 86, 0.1)',
        themeGreen20: 'rgba(48, 174, 86, 0.2)',
        themeBlack30: 'rgba(0, 0, 0, 0.3)',
        themeWhite40: 'rgba(255, 255, 255, 0.4)',
        themeRed: '#f01717',
        themeBlue: '#004eff',
        black: '#111111'
      },
      fontSize: {
        h1: 'var(--font-size-h1)',
        h2: 'var(--font-size-h2)',
        h3: 'var(--font-size-h3)',
        title1: 'var(--font-size-title1)',
        title2: 'var(--font-size-title2)',
        body1: 'var(--font-size-body1)',
        body2: 'var(--font-size-body2)',
        body3: 'var(--font-size-body3)',
        subtext: 'var(--font-size-subtext)',
        button: 'var(--font-size-button)'
      },
      lineHeight: {
        h1: 'var(--line-height-h1)',
        h2: 'var(--line-height-h2)',
        h3: 'var(--line-height-h3)',
        title1: 'var(--line-height-title1)',
        title2: 'var(--line-height-title2)',
        body1: 'var(--line-height-body1)',
        body2: 'var(--line-height-body2)',
        body3: 'var(--line-height-body3)',
        subtext: 'var(--line-height-subtext)',
        button: 'var(--line-height-button)'
      },
      letterSpacing: {
        h1: 'var(--letter-spacing-h1)',
        h2: 'var(--letter-spacing-h2)',
        h3: 'var(--letter-spacing-h3)',
        title1: 'var(--letter-spacing-title1)',
        title2: 'var(--letter-spacing-title2)',
        body1: 'var(--letter-spacing-body1)',
        body2: 'var(--letter-spacing-body2)',
        body3: 'var(--letter-spacing-body3)',
        subtext: 'var(--letter-spacing-subtext)',
        button: 'var(--letter-spacing-button)'
      }
    },
    screens: {
      sm: '640px',
      // => @media (min-width: 640px) { ... }
      md: '768px',
      // => @media (min-width: 768px) { ... }
      lg: '1024px',
      // => @media (min-width: 1024px) { ... }
      xl: '1280px',
      // => @media (min-width: 1280px) { ... }
      '2xl': '1440px',
      // => @media (min-width: 1440px) { ... }
      '3xl': '1920px'
      // => @media (min-width: 1920px) { ... }
    },
    fontFamily: {
      inter: 'Inter'
    }
  },
  plugins: []
};

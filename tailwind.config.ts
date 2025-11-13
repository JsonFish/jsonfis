import type { Config } from 'tailwindcss';
// eslint-disable-next-line @typescript-eslint/no-require-imports
import tailwindcssAnimate = require('tailwindcss-animate');

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        btnHover: 'var(--header-btn-hover-bgc)',
        footer: 'var(--footer-background-color)',
        menu: 'var(--menu-text-color)',
        menuActive: 'var(--menu-text-active-color)',
        loginBtnBg: 'var(--login-btn-bg-color)',
        loginBtnText: 'var(--login-btn-color)',
        loginBtnHover: 'var(--login-btn-color-hover)',
        articleCard: 'var(--article-card-background-color)',
        chatBg: 'var(--chat-bg-color)',
      },
      width: {
        '5': '15rem',
        '33': '33rem',
        '45': '45rem',
        '50': '50rem',
        '60': '60rem',
        '65': '65rem',
        '70': '70rem',
        '75': '75rem',
      },
      height: {
        '30': '20rem',
        '38': '38rem',
      },
      fontSize: {
        '10': '0.6rem',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        botanical: {
          cream: 'rgb(var(--bg-main-rgb) / <alpha-value>)',
          paper: 'rgb(var(--bg-card-rgb) / <alpha-value>)',
          sand: 'rgb(var(--bg-sand-rgb) / <alpha-value>)',
          border: 'rgb(var(--border-color-rgb) / <alpha-value>)',
          forest: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
          forestDark: 'rgb(var(--color-primary-hover-rgb) / <alpha-value>)',
          forestLight: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          sage: 'rgb(var(--color-sage-text-rgb) / <alpha-value>)',
          sageLight: 'rgb(var(--color-tag-bg-rgb) / <alpha-value>)',
          moss: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          ink: 'rgb(var(--text-main-rgb) / <alpha-value>)',
          muted: 'rgb(var(--text-muted-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: [
          '"Noto Sans TC"',
          '"PingFang TC"',
          '"Microsoft JhengHei"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        serif: [
          '"Noto Serif TC"',
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'serif',
        ],
      },
      boxShadow: {
        card: '0 2px 10px -2px rgb(var(--color-primary-rgb) / 0.08), 0 1px 3px rgb(var(--color-primary-rgb) / 0.04)',
        cardHover:
          '0 10px 24px -6px rgb(var(--color-primary-rgb) / 0.16), 0 4px 10px -4px rgb(var(--color-primary-rgb) / 0.09)',
      },
    },
  },
  plugins: [],
};

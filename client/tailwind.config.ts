import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'md-lap': { max: '1400px' },
        'sm-lap': { max: '1200px' },
        'ipad-land': { max: '1024px' },
        'mob-land': { max: '767px' },
      },
      colors: {
        primary: 'var(--theme-primary, #256B3A)',
        secondary: 'var(--theme-secondary, #17AA5C)',
        bg: 'var(--theme-bg, #f8fafc)',
        'bg-card': 'var(--theme-bg-card, #ffffff)',
        'bg-herbal': 'var(--theme-bg-herbal, #dde9de)',
        heading: 'var(--theme-heading, #111827)',
        text: 'var(--theme-text, #374151)',
        'text-muted': 'var(--theme-text-muted, #6b7280)',
        'text-on-primary': 'var(--theme-text-on-primary, #ffffff)',
        'white-soft': '#f9fafb',
        'white-muted': '#f3f4f6',
        'white-light': '#e5e7eb',
      },
      spacing: {
        13: '3.25rem',
        130: '32.5rem',
        150: '37.5rem',
        170: '42.5rem',
        360: '90rem',
      },
      maxWidth: {
        360: '90rem',
      },
      fontFamily: {
        anton: ['var(--font-anton)', 'Impact', 'Arial Black', 'sans-serif'],
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(0, 0, 0, 0.02)',
      },
    },
  },
  plugins: [],
};

export default config;

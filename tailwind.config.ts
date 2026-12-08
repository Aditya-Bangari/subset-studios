import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx,mdx}'],
  theme: {
    extend: {
      colors: {
        char: {
          DEFAULT: '#cad62a',
          deep: '#a8b524',
          glow: '#d8e158',
        },
        paper: {
          DEFAULT: '#f3eee2',
          deep: '#e8e1d0',
        },
        ink: {
          DEFAULT: '#0f0e0a',
          soft: '#4a4640',
          // Darkened from #8a8478 (3.2:1) to meet WCAG AA 4.5:1 on paper while staying muted
          faint: '#6b675d',
        },
      },
      fontFamily: {
        logo: ['var(--font-archivo-black)', 'Helvetica Neue', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Times New Roman', 'serif'],
        serif: ['var(--font-newsreader)', 'Times New Roman', 'serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      fontVariationSettings: {
        opsz144: '"opsz" 144',
        opsz96: '"opsz" 96',
      },
    },
  },
  plugins: [],
};

export default config;

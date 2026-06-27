/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        primary: 'var(--color-primary)',
        accent: 'var(--color-accent)',
        cta: 'var(--color-cta)',
        text: 'var(--color-text)',
        muted: 'var(--color-muted)',
        border: 'var(--color-border)',
        ink: 'var(--color-ink)',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(15, 23, 42, 0.06)',
        glow: '0 0 0 1px rgba(217, 119, 6, 0.16), 0 18px 50px rgba(217, 119, 6, 0.12)',
      },
      borderRadius: {
        xl2: '1.5rem',
        xl3: '2rem',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1440px',
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/index.html', './app/src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1a2744',
        'navy-deep': '#0f1b2d',
        ocean: '#2563eb',
        'ocean-light': '#3b82f6',
        sand: '#f5f0e8',
        'sand-light': '#faf8f4',
        slate: '#64748b',
        'text-dark': '#0f172a',
        'text-muted': '#475569',
      },
      fontFamily: {
        inter: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'card-active': '0 4px 12px rgba(37, 99, 235, 0.12)',
      },
    },
  },
  plugins: [],
};

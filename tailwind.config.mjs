/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'unvibed-dark': '#0a0a0a',
        'unvibed-gray': '#1a1a1a',
        'unvibed-border': '#2a2a2a',
        'unvibed-text': '#e5e5e5',
        'unvibed-text-muted': '#a3a3a3',
        'unvibed-accent': '#3b82f6',
        'unvibed-accent-muted': '#1e40af',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'unvibed': '1200px',
      },
    },
  },
  plugins: [],
}


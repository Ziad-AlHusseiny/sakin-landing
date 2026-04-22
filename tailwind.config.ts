import type { Config } from 'tailwindcss'

/** Present for tooling (shadcn / IDE); Tailwind v4 uses CSS-first config via Vite. */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
} satisfies Config

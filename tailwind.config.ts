import type { Config } from 'tailwindcss'

// In Tailwind v4, design tokens (colors, fonts, shadows) are defined via
// @theme in app/globals.css — not here. This file only handles content paths.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}

export default config

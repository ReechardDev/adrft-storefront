
import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      container: { center: true, padding: '1rem' },
      colors: { brand: { black: '#0A0A0A', ivory: '#F7F6F4', ash: '#C9C9C9', gold: '#D5B981' } },
      fontFamily: {
        display: ['ui-sans-serif','system-ui','Inter','sans-serif'],
        body: ['ui-sans-serif','system-ui','Inter','sans-serif']
      }
    }
  },
  plugins: []
}
export default config

import type { Config } from 'tailwindcss';
// Palette: #190019 night, #2B124C violet, #522B5B plum, #854F6C mauve, #DFB6B2 rose, #FBE4D8 bone.
export default { content: ['./app/**/*.tsx', './components/**/*.tsx'],
  theme: { extend: { colors: { paper: 'var(--c-paper)', ink: 'var(--c-ink)', bone: '#FBE4D8', accent: '#DFB6B2', night: '#190019', violet: '#2B124C', plum: '#522B5B', mauve: '#854F6C' },
    fontFamily: { sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'] } } } } satisfies Config;

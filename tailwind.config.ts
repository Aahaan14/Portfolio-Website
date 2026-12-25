import type { Config } from 'tailwindcss';
// Palette: #050403 night, #0d0806 violet, #3a170c plum, #a34a24 mauve, #e07a3f rose, #ede6dc bone.
export default { content: ['./app/**/*.tsx', './components/**/*.tsx'],
  theme: { extend: { colors: { paper: 'var(--c-paper)', ink: 'var(--c-ink)', bone: 'var(--c-bone)', accent: 'var(--c-accent)', night: 'var(--c-night)', violet: '#0d0806', plum: '#3a170c', mauve: '#a34a24' },
    fontFamily: { sans: ['var(--font-body)', 'system-ui', 'sans-serif'] } } } } satisfies Config;

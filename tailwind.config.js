/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './cases/**/*.html',
    './src/js/**/*.js',
    './src/data/**/*.js',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brutalist-minimalist foundation + controlled glow accents.
        base: '#090A10',      // near-black blueprint base
        surface: '#11132A',   // deep indigo panels
        violet: '#8B5CF6',    // primary accent
        cyan: '#06B6D4',      // secondary accent
        line: '#272A45',      // 1px hairlines on dark
        ink: '#F4F5FA',
        sub: '#A7ACBF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        // Fluid type scale driven by clamp() so headings stay heavy and condensed.
        'mega': 'clamp(3.5rem, 9vw, 8.5rem)',
        'hero': 'clamp(2.25rem, 6vw, 5rem)',
        'h2': 'clamp(1.75rem, 4vw, 3.25rem)',
        'h3': 'clamp(1.2rem, 2.4vw, 1.7rem)',
      },
      letterSpacing: {
        tightest: '-0.05em',
        mono: '0.08em',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(139,92,246,.45), 0 0 34px -8px rgba(139,92,246,.5)',
        glowCyan: '0 0 0 1px rgba(6,182,212,.4), 0 0 34px -10px rgba(6,182,212,.55)',
        card: '0 24px 60px -28px rgba(0,0,0,.85)',
      },
    },
  },
  plugins: [],
};

export default {
  content: ['./dev.html', './src/dev/*.js'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: { ink: '#090A10', panel: '#11132A', iris: '#8B5CF6', signal: '#06B6D4' },
      fontFamily: { display: ['Shoulders', 'Impact', 'sans-serif'], mono: ['JetBrains', 'monospace'] },
    },
  },
};

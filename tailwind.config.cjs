/** Agentdeck Tailwind config. The preset maps every Figma variable to a utility. */
module.exports = {
  presets: [require('./tailwind.preset.cjs')],
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  plugins: [],
};

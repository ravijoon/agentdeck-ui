// Agentdeck Tailwind preset. Requires src/styles/tokens.css to be loaded.
// Usage: module.exports = { presets: [require('./tailwind.preset.cjs')], darkMode: ['selector', '[data-theme="dark"]'] }
const v = (n) => `var(--${n})`;
const group = (prefix, keys) => Object.fromEntries(keys.map((k) => [k, v(`${prefix}-${k}`)]));
const status = ['default', 'subtle', 'text', 'border'];
module.exports = {
  theme: {
    extend: {
      colors: {
        bg: group('bg', ['canvas', 'subtle']),
        surface: group('surface', ['default', 'raised', 'sunken', 'hover', 'pressed', 'selected', 'inverse']),
        fg: group('text', ['primary', 'secondary', 'tertiary', 'disabled', 'inverse', 'on-accent', 'link']),
        line: group('border', ['subtle', 'default', 'strong', 'focus']),
        accent: { ...group('accent', ['default', 'hover', 'pressed', 'subtle', 'text', 'border']), DEFAULT: v('accent-default') },
        success: group('success', status),
        warning: group('warning', status),
        danger: { ...group('danger', status), hover: v('danger-hover') },
        info: group('info', status),
        chart: { 1: v('chart-1'), 2: v('chart-2'), 3: v('chart-3'), 4: v('chart-4'), 5: v('chart-5'), neutral: v('chart-neutral') },
        scrim: v('overlay-scrim'),
      },
      fontFamily: { sans: [v('font-sans')], mono: [v('font-mono')] },
      fontSize: {
        display: ['48px', { lineHeight: '56px', letterSpacing: '-0.022em', fontWeight: '600' }],
        h1: ['36px', { lineHeight: '44px', letterSpacing: '-0.02em', fontWeight: '600' }],
        h2: ['30px', { lineHeight: '38px', letterSpacing: '-0.016em', fontWeight: '600' }],
        h3: ['24px', { lineHeight: '32px', letterSpacing: '-0.012em', fontWeight: '600' }],
        h4: ['20px', { lineHeight: '28px', letterSpacing: '-0.008em', fontWeight: '600' }],
        h5: ['16px', { lineHeight: '24px', letterSpacing: '-0.004em', fontWeight: '600' }],
        'body-lg': ['16px', '24px'], 'body-md': ['14px', '20px'], 'body-sm': ['13px', '18px'],
        caption: ['12px', '16px'], 'label-md': ['14px', { lineHeight: '20px', fontWeight: '500' }],
        'label-sm': ['12px', { lineHeight: '16px', fontWeight: '500' }],
        overline: ['12px', { lineHeight: '16px', letterSpacing: '0.06em', fontWeight: '500' }],
        code: ['13px', '20px'], numeric: ['14px', { lineHeight: '20px', fontWeight: '500' }],
      },
      spacing: { 0.5: '2px', 1: '4px', 1.5: '6px', 2: '8px', 3: '12px', 4: '16px', 5: '20px', 6: '24px', 8: '32px', 10: '40px', 12: '48px', 16: '64px', 20: '80px', 24: '96px' },
      borderRadius: { xs: '4px', sm: '6px', md: '8px', lg: '12px', xl: '16px', '2xl': '24px', full: '9999px' },
      boxShadow: { 1: v('shadow-1'), 2: v('shadow-2'), 3: v('shadow-3'), 4: v('shadow-4'), 5: v('shadow-5'), focus: v('ring-focus'), 'focus-danger': v('ring-danger') },
      height: { 'control-sm': '28px', 'control-md': '36px', 'control-lg': '44px', touch: '44px' },
      minHeight: { touch: '44px' }, minWidth: { touch: '44px' },
    },
  },
};

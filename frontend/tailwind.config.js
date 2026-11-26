const c = (token) => `color-mix(in srgb, var(${token}) calc(<alpha-value> * 100%), transparent)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: c('--primary'),
        'primary-hover': c('--primary-hover'),
        'primary-soft': c('--primary-soft'),
        'on-primary': c('--on-primary'),
        'primary-container': c('--primary-container'),
        'on-primary-container': c('--on-primary-container'),

        secondary: c('--secondary'),
        'on-secondary': c('--on-secondary'),
        'secondary-container': c('--secondary-container'),
        'on-secondary-container': c('--on-secondary-container'),

        tertiary: c('--tertiary'),
        'on-tertiary': c('--on-tertiary'),
        'tertiary-container': c('--tertiary-container'),
        'on-tertiary-container': c('--on-tertiary-container'),

        error: c('--error'),
        'on-error': c('--on-error'),
        'error-container': c('--error-container'),
        'on-error-container': c('--on-error-container'),

        background: c('--background'),
        'on-background': c('--on-background'),

        surface: c('--surface'),
        'on-surface': c('--on-surface'),
        'surface-variant': c('--surface-variant'),
        'on-surface-variant': c('--on-surface-variant'),

        outline: c('--outline'),
        'outline-variant': c('--outline-variant'),

        'surface-container-lowest': c('--surface-container-lowest'),
        'surface-container-low': c('--surface-container-low'),
        'surface-container': c('--surface-container'),
        'surface-container-high': c('--surface-container-high'),
        'surface-container-highest': c('--surface-container-highest'),

        'surface-dim': c('--surface-dim'),
        'surface-bright': c('--surface-bright'),
        'surface-tint': c('--surface-tint'),

        'inverse-surface': c('--inverse-surface'),
        'inverse-on-surface': c('--inverse-on-surface'),
        'inverse-primary': c('--inverse-primary'),

        'primary-fixed': c('--primary-fixed'),
        'primary-fixed-dim': c('--primary-fixed-dim'),
        'on-primary-fixed': c('--on-primary-fixed'),
        'on-primary-fixed-variant': c('--on-primary-fixed-variant'),

        'secondary-fixed': c('--secondary-fixed'),
        'secondary-fixed-dim': c('--secondary-fixed-dim'),
        'on-secondary-fixed': c('--on-secondary-fixed'),
        'on-secondary-fixed-variant': c('--on-secondary-fixed-variant'),

        'tertiary-fixed': c('--tertiary-fixed'),
        'tertiary-fixed-dim': c('--tertiary-fixed-dim'),
        'on-tertiary-fixed': c('--on-tertiary-fixed'),
        'on-tertiary-fixed-variant': c('--on-tertiary-fixed-variant'),

        bg: c('--bg'),
        sidebar: c('--sidebar'),
        'surface-card': c('--surface-card'),
        'surface-2': c('--surface-2'),
        border: c('--border'),
        text: c('--text'),
        'text-secondary': c('--text-secondary'),
        muted: c('--text-muted'),
        'accent-warm': c('--accent-warm'),
        'accent-indigo': c('--accent-indigo'),

        'status-available': c('--status-available'),
        'status-loaned': c('--status-loaned'),
        'status-reserved': c('--status-reserved'),
        'status-limited': c('--status-limited'),
        'status-defect': c('--status-defect'),
        'status-maintenance': c('--status-maintenance'),
        'status-retired': c('--status-retired'),

        'badge-blue': c('--text-badge-blue'),
        'badge-green': c('--text-badge-green'),
        'badge-orange': c('--text-badge-orange'),
        'badge-red': c('--text-badge-red'),
        'badge-yellow': c('--text-badge-yellow'),
        'badge-violet': c('--text-badge-violet'),
        'badge-pink': c('--text-badge-pink'),
        'badge-cyan': c('--text-badge-cyan'),

        'bg-badge-blue': c('--bg-badge-blue'),
        'text-badge-blue': c('--text-badge-blue'),
        'border-badge-blue': c('--border-badge-blue'),
        'bg-badge-green': c('--bg-badge-green'),
        'text-badge-green': c('--text-badge-green'),
        'border-badge-green': c('--border-badge-green'),
        'bg-badge-orange': c('--bg-badge-orange'),
        'text-badge-orange': c('--text-badge-orange'),
        'border-badge-orange': c('--border-badge-orange'),
        'bg-badge-red': c('--bg-badge-red'),
        'text-badge-red': c('--text-badge-red'),
        'border-badge-red': c('--border-badge-red'),
        'bg-badge-yellow': c('--bg-badge-yellow'),
        'text-badge-yellow': c('--text-badge-yellow'),
        'border-badge-yellow': c('--border-badge-yellow'),
        'bg-badge-violet': c('--bg-badge-violet'),
        'text-badge-violet': c('--text-badge-violet'),
        'border-badge-violet': c('--border-badge-violet'),
        'bg-badge-pink': c('--bg-badge-pink'),
        'text-badge-pink': c('--text-badge-pink'),
        'border-badge-pink': c('--border-badge-pink'),
        'bg-badge-cyan': c('--bg-badge-cyan'),
        'text-badge-cyan': c('--text-badge-cyan'),
        'border-badge-cyan': c('--border-badge-cyan'),

        'header-btn': c('--bg-header-btn'),
        'header-btn-hover': c('--bg-header-btn-hover'),
        'sidebar-item-hover': c('--bg-sidebar-item-hover'),
        'sidebar-item-active': c('--bg-sidebar-item-active')
      },
      borderRadius: {
        DEFAULT: '0.375rem',
        sm: '0.375rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.5rem',
        '2xl': '0.5rem',
      },
      spacing: {
        sidebar_collapsed: '64px',
        table_cell_padding: '12px 16px',
        container_gap: '24px',
        sidebar_width: '240px',
        grid_gutter: '16px'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        'label-caps': ['Inter', 'sans-serif'],
        'display-lg': ['Inter', 'sans-serif'],
        'body-sm': ['Inter', 'sans-serif'],
        'mono-data': ['JetBrains Mono', 'monospace'],
        'headline-md': ['Inter', 'sans-serif'],
        'title-sm': ['Inter', 'sans-serif'],
        'body-md': ['Inter', 'sans-serif']
      },
      fontSize: {
        'label-caps': ['11px', { lineHeight: '16px', letterSpacing: '0.05em', fontWeight: '700' }],
        'display-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.02em', fontWeight: '600' }],
        'body-sm': ['13px', { lineHeight: '18px', fontWeight: '400' }],
        'mono-data': ['13px', { lineHeight: '20px', fontWeight: '400' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'title-sm': ['18px', { lineHeight: '28px', fontWeight: '500' }],
        'body-md': ['14px', { lineHeight: '20px', fontWeight: '400' }]
      }
    }
  },
  plugins: []
};

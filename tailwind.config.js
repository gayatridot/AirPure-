/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          deep: '#102A2A',
          DEFAULT: '#163C3A',
          dark: '#0C1F1F',
          surface: '#1E4745',
        },
        teal: {
          dark: '#173E46',
          muted: '#24525C',
        },
        mint: {
          accent: '#36C9A0',
          hover: '#2EB58F',
          soft: '#E7F4EF',
          light: '#F0F9F5',
          border: '#C3E7DA',
        },
        surface: {
          offwhite: '#F7FAF8',
          white: '#FFFFFF',
          muted: '#EDF3F0',
          card: '#FFFFFF',
        },
        amber: {
          warm: '#F2B45B',
          soft: '#FEF3E2',
        },
        coral: {
          soft: '#E56B65',
          light: '#FDECEB',
        },
        slate: {
          muted: '#64748B',
          light: '#94A3B8',
        },
        text: {
          dark: '#17302D',
          muted: '#4A635E',
          dim: '#6D827E',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif'
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace'
        ]
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(16, 42, 42, 0.04), 0 1px 2px -1px rgba(16, 42, 42, 0.04)',
        'card': '0 4px 12px -2px rgba(16, 42, 42, 0.06), 0 2px 6px -2px rgba(16, 42, 42, 0.04)',
        'elevated': '0 12px 24px -4px rgba(16, 42, 42, 0.08), 0 4px 8px -2px rgba(16, 42, 42, 0.04)',
        'hero': '0 20px 40px -15px rgba(16, 42, 42, 0.25)',
      }
    },
  },
  plugins: [],
}

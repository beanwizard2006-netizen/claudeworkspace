/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0F',
        panel: '#101017',
        panel2: '#14141D',
        raise: '#191924',
        line: 'rgba(255,255,255,0.07)',
        lineStrong: 'rgba(255,255,255,0.13)',
        exl: '#F26722',
        exlBright: '#FF7E38',
        cyanx: '#00D9E0',
        violetx: '#7A63FF',
        mintx: '#2BD98F',
        body: '#EDEDF2',
        mut: '#9C9CAF',
        dim: '#63637A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        wide2: '0.14em',
      },
    },
  },
  plugins: [],
}

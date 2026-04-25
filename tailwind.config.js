/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'nova-black': '#080810',
        'nova-dark': '#10101E',
        'nova-surface': '#16162A',
        'nova-violet': '#6C47FF',
        'nova-violet-dark': '#5535DD',
        'nova-cyan': '#00CFFF',
        'nova-muted': '#8B8FAA',
        'nova-border': 'rgba(255,255,255,0.1)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'nova-glow': 'radial-gradient(ellipse at 50% 0%, rgba(108,71,255,0.25) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
};

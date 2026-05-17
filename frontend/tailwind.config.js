/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Segoe UI"', 'sans-serif'],
        body: ['"DM Sans"', '"Segoe UI"', 'sans-serif']
      },
      colors: {
        ink: '#0f172a',
        slateInk: '#1f2937',
        accent: '#0ea5e9',
        ember: '#f97316',
        sand: '#f5f5f0',
        moss: '#0f766e'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(14,165,233,0.4), 0 12px 40px rgba(15,23,42,0.25)'
      }
    }
  },
  plugins: []
};

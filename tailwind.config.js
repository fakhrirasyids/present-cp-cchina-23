/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#009689',
          dark: '#00695f',
          soft: '#e8fbf8'
        },
        ink: '#081221',
        sand: '#f5efe5',
        ember: '#8f4a19'
      },
      boxShadow: {
        panel: '0 24px 70px rgba(2, 12, 20, 0.12)',
        soft: '0 16px 40px rgba(2, 12, 20, 0.08)'
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at 20% 20%, rgba(0,150,137,0.18), transparent 24%), radial-gradient(circle at 80% 18%, rgba(255,255,255,0.08), transparent 14%), linear-gradient(135deg, #081221 0%, #0a1a26 48%, #0c2321 100%)'
      }
    }
  },
  plugins: []
}

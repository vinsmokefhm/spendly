/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#eefdf4',
          100: '#d6fae3',
          200: '#b0f2cb',
          300: '#7ce5ab',
          400: '#43d187',
          500: '#1fb56c',
          600: '#149257',
          700: '#137548',
          800: '#135c3c',
          900: '#114c33'
        }
      }
    }
  },
  plugins: []
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,ts}"
  ],
  theme: {
    extend: {
      colors: {
        wnd: {
          primary: '#A21C27',
          'primary-hover': '#87242A',
          dark: '#1E1E1E',
          'dark-alt': '#363636',
          background: '#FFFFFF',
          surface: '#FFFFFF',
          text: '#111111',
          muted: '#6B6B6B',
          border: '#E6E6E6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

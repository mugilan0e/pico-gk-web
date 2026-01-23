/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7fa',
          100: '#eaeef4',
          200: '#d0dae7',
          300: '#a7bbd4',
          400: '#7797bc',
          500: '#5678a5',
          600: '#425E8B',
          700: '#364d71',
          800: '#2f425f',
          900: '#2b3950',
        },
        dark: {
          50: '#f5f6f7',
          100: '#e4e7eb',
          200: '#c8cdd4',
          300: '#9fa7b3',
          400: '#6d788c',
          500: '#505972',
          600: '#3f4659',
          700: '#363b4a',
          800: '#2f333f',
          900: '#1a1d24',
        },
      },
    },
  },
  plugins: [],
}

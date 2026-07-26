/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          500: '#FF4500',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

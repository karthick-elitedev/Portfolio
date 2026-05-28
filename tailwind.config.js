/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      borderColor: {
        secondary : 'rgb(52, 61, 90)',
      }
    },
    fontFamily: {
      'Hero':'Kaushan Script'
    }
  },
  plugins: [],
}


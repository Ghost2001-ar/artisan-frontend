/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        green: {
          primary: '#1B5E3B',
          mid:     '#2E7D52',
          light:   '#E8F5EE',
          dark:    '#0F3D25',
        },
        gold: {
          DEFAULT: '#D4A847',
          light:   '#F5E6B8',
          dark:    '#A07830',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

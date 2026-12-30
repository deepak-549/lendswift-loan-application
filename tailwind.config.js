/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          900: '#102b46', 800: '#173c5e', 700: '#1f4e79', 500: '#3478ad',
        },
        accent: '#27ae60',
      },
    },
  },
  plugins: [],
};

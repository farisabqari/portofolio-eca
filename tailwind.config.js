/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#264d2f',
        secondary: '#5f7d62',
        light: '#f4f6f1',
        cream: '#f7f6f2',
        accent: '#dbe7d8',
        'accent-cream': '#f3efe6',
        glass: 'rgba(255,255,255,0.15)',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        glass: '16px',
      },
    },
  },
  plugins: [],
}

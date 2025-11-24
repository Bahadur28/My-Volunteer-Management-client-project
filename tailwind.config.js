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
          500: "#4f46e5", // তোমার পছন্দমতো color
          600: "#4338ca",
        },
      },
    },
  },
  plugins: [],
}


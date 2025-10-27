/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f1f7ff",
          100: "#dbe8ff",
          200: "#b3ceff",
          300: "#8ab3ff",
          400: "#6299ff",
          500: "#3a7fff",
          600: "#1f65e6",
          700: "#154db4",
          800: "#0f3782",
          900: "#0a2351"
        }
      }
    }
  },
  plugins: []
};

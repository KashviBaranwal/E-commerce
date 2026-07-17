/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1F2A24",
        canvas: "#F7F5EF",
        pine: "#28453A",
        moss: "#5C7A63",
        clay: "#C46A3E",
        gold: "#C99A3B",
        line: "#DCD6C6",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};

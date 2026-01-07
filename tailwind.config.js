/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#1392ec",
        "background-light": "#f6f7f8",
        "background-dark": "#101a22",
        "text-light": "#111518",
        "text-dark": "#ffffff",
        "text-muted-light": "#617989",
        "text-muted-dark": "#a0b3c1",
        "border-light": "#dbe1e6",
        "border-dark": "#2a3b4a",
        "card-light": "#ffffff",
        "card-dark": "#1a2732"
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"]
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px"
      }
    }
  },
  plugins: [],
}


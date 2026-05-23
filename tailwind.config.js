/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B93EF",
        secondary: "#FED33A",
        accent: "#FFFFFF",
        error: "#C31B1B",
        success: "#34C759",
        muted: "#58585A",
        surface: "#1D2021",
      },
      fontFamily: {
        sans: ["Nunito", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["3.5rem", { lineHeight: "1.1", fontWeight: "700" }], // 56px
        h2: ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }], // 40px
        h3: ["2rem", { lineHeight: "1.2", fontWeight: "700" }], // 32px
        h4: ["1.5rem", { lineHeight: "1.3", fontWeight: "600" }], // 24px
        h5: ["1.25rem", { lineHeight: "1.3", fontWeight: "600" }], // 20px
        h6: ["1rem", { lineHeight: "1.3", fontWeight: "600" }], // 16px

        body: ["rem", { lineHeight: "1.3", fontWeight: "400" }], // 16px
        caption: ["1rem", { lineHeight: "1.3", fontWeight: "400" }], // 16px
        label: ["0.875rem", { lineHeight: "1.3", fontWeight: "600" }], // 14px
        code: ["0.875rem", { lineHeight: "1.3", fontWeight: "600" }], // 14px
      },
    },
  },
  plugins: [],
};

import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#22361e",
        secondary: "#FED33A",
        accent: "#FFFFFF",
        error: "#C31B1B",
        success: "#34C759",
        muted: "#58585A",
        surface: "#1D2021",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Montserrat", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["3.5rem", { lineHeight: "1.1", fontWeight: "700" }],
        h2: ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        h3: ["2rem", { lineHeight: "1.2", fontWeight: "700" }],
        h4: ["1.5rem", { lineHeight: "1.3", fontWeight: "600" }],
        h5: ["1.25rem", { lineHeight: "1.3", fontWeight: "600" }],
        h6: ["1rem", { lineHeight: "1.3", fontWeight: "600" }],
        body: ["1rem", { lineHeight: "1.3", fontWeight: "400" }],
        caption: ["1rem", { lineHeight: "1.3", fontWeight: "400" }],
        label: ["0.875rem", { lineHeight: "1.3", fontWeight: "600" }],
        code: ["0.875rem", { lineHeight: "1.3", fontWeight: "600" }],
      },
    },
  },
  plugins: [
    heroui({
      themes: {
        dark: {
          colors: {
            background: "#0f1115",
          },
        },
      },
    }),
  ],
};

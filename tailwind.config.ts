import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mustard: "#E4A11B",
        saffron: "#F3C969",
        road: "#17212B",
        night: "#0D1720",
        cream: "#FFF8EA",
        warm: "#F3F0E8",
        surface: "#FBFAF6",
        field: "#F5F2EB",
        leaf: "#3F6B4F",
        ink: "#182026",
        line: "#DED7C7",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 32px rgba(24, 32, 38, 0.08)",
        lift: "0 18px 44px rgba(24, 32, 38, 0.14)",
      },
    },
  },
  plugins: [],
} satisfies Config;

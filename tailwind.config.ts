import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      maxWidth: {
        content: "72rem"
      },
      colors: {
        ink: "#111827",
        slate: "#4b5563",
        line: "#e5e7eb",
        surface: "#f9fafb",
        brand: "#0f172a"
      }
    },
  },
  plugins: [],
};

export default config;

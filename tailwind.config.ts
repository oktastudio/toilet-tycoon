import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aspal: "#1d2227",
        beton: "#c9c6bb",
        sinyal: "#f2b705",
        keramik: "#5f9ea0",
      },
    },
  },
  plugins: [],
};

export default config;

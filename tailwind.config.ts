import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#05070d",
          navy: "#0a1224",
          blue: "#1e6fff",
          electric: "#3aa0ff",
        },
      },
    },
  },
  plugins: [],
};
export default config;

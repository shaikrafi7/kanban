import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#ecad0a",
        primary: "#209dd7",
        secondary: "#753991",
        "dark-navy": "#032147",
        "gray-text": "#888888",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";
const colors = require("./src/styles/colors").default;

const config: Config = {
  content: [
    "./node_modules/flowbite-react/**/*.js",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    colors,
    fontFamily: {
      inter: ["Inter", "sans-serif"],
    },
    fontSize: {
      xxl: "1.75rem",
      xl: "1.5rem",
      lg: "1.25rem",
      md: "1rem",
      sm: "0.875rem",
      xs: "0.75rem",
      xxs: "0.625rem",
      xxxs: "0.5rem",
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      lineHeight: {
        "18px": "1.124rem",
      },
      maxWidth: {
        "1232": "1232px",
      },
    },
  },
  plugins: [require("flowbite/plugin")],
  darkMode: "class",
};
export default config;

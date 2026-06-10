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
        limestone: {
          50: "#FAF8F5",
          100: "#F5F0EA",
          200: "#EBE3D6",
          300: "#DDD2BF",
          400: "#C9BA9F",
          500: "#B5A283",
        },
        sand: {
          50: "#FDFCF9",
          100: "#F9F6EF",
          200: "#F0EADB",
          300: "#E4D9C0",
          400: "#D4C49E",
          500: "#C4AE7D",
        },
        oak: {
          DEFAULT: "#2C2418",
          50: "#F6F4F2",
          100: "#E8E3DD",
          200: "#CFC5B7",
          300: "#A69580",
          400: "#7A6A55",
          500: "#54473A",
          600: "#3E3529",
          700: "#2C2418",
          800: "#1E1810",
          900: "#120E0A",
        },
        sky: {
          DEFAULT: "#2A5B8C",
          50: "#EEF4FA",
          100: "#D4E3F2",
          200: "#A9C7E5",
          300: "#7EABD8",
          400: "#538FCB",
          500: "#2A5B8C",
          600: "#224A72",
          700: "#1A3958",
          800: "#12283E",
          900: "#0A1724",
        },
        gold: {
          DEFAULT: "#C8962E",
          50: "#FBF6EC",
          100: "#F5E8CC",
          200: "#EBD199",
          300: "#E1BA66",
          400: "#D4A63F",
          500: "#C8962E",
          600: "#A07A25",
          700: "#785C1C",
          800: "#503E13",
          900: "#28200A",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-archivo)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

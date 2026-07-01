import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        darkGrey: "#464646",
        darkGreen: "#047631",
        lightGrey: "#C6C6C6",
        heroButton: "#15783D",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(180deg, #047631 0%, #07DC5B 100%)",
      },
    },
  },
  plugins: [daisyui],
};
export default config;

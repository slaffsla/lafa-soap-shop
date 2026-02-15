import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f4',
          100: '#dcf2e3',
          200: '#bce4ca',
          300: '#8fcea5',
          400: '#5cb078',
          500: '#389156',
          600: '#2a7443',
          700: '#235c37',
          800: '#1f4a2e',
          900: '#1a3d26',
        },
      },
    },
  },
  plugins: [],
};
export default config;

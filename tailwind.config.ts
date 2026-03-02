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
        'brand-primary': '#0B3C5D',
        'brand-secondary': '#1E5FA3',
        'brand-accent': '#22D3EE',
        'neutral-cool': '#64748B',
        'neutral-light': '#F1F5F9',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'brand': '10px',
      },
    },
  },
  plugins: [],
};
export default config;

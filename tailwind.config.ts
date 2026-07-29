import type { Config } from "tailwindcss";
const config: Config = { darkMode: ["class"], content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#101113", paper: "#fbfbfa", accent: "#2563eb" }, fontFamily: { sans: ["var(--font-geist)", "Arial", "sans-serif"] }, boxShadow: { card: "0 1px 2px rgb(0 0 0 / .03), 0 12px 32px rgb(0 0 0 / .05)" } } }, plugins: [] };
export default config;

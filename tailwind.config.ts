import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#15251f", forest: "#176b4b", mint: "#e8f5ee", paper: "#f7f8f5" }, boxShadow: { soft: "0 12px 40px rgba(20, 45, 34, .07)" } } }, plugins: [] };
export default config;

import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"], theme: { extend: { colors: { brand: { 50: "#eefbf6", 100: "#d5f5e7", 500: "#15966a", 600: "#0d7d58", 700: "#0a6549", 900: "#123b31" }, ink: "#17352e", cream: "#f7f8f4" }, boxShadow: { soft: "0 12px 35px rgba(17,55,45,.08)" } } }, plugins: [] } satisfies Config;

import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        success: "#2dd4bf",
        warning: "#f59e0b",
        danger: "#fb7185"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "Manrope", "ui-sans-serif", "system-ui"],
        display: ["var(--font-space-grotesk)", "Space Grotesk", "var(--font-manrope)", "ui-sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(45, 212, 191, 0.18)",
        panel: "0 20px 60px rgba(15, 23, 42, 0.12)"
      },
      backgroundImage: {
        "aurora-radial": "radial-gradient(circle at top left, rgba(45, 212, 191, 0.26), transparent 28%), radial-gradient(circle at top right, rgba(129, 140, 248, 0.23), transparent 30%), linear-gradient(135deg, #07111f 0%, #0f172a 52%, #111827 100%)"
      }
    }
  },
  plugins: [animate]
};

export default config;

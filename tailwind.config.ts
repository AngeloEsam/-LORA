import type { Config } from "tailwindcss";

// Colors resolve from CSS variables set from brand.config.ts (src/lib/theme.ts),
// so rebranding never touches components.
const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: token("cream"),
        champagne: token("champagne"),
        cocoa: token("cocoa"),
        ink: token("ink"),
        paper: token("paper"),
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.22em" },
      transitionTimingFunction: { luxe: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translate3d(0, 110%, 0)" }, to: { opacity: "1", transform: "translate3d(0, 0, 0)" } },
        fade: { from: { opacity: "0", transform: "translate3d(0, 16px, 0)" }, to: { opacity: "1", transform: "translate3d(0, 0, 0)" } },
        modal: { from: { opacity: "0", transform: "translate3d(0, 24px, 0)" }, to: { opacity: "1", transform: "translate3d(0, 0, 0)" } },
        fadein: { from: { opacity: "0" }, to: { opacity: "1" } },
        float: { "0%, 100%": { transform: "translate3d(0, 0, 0)" }, "50%": { transform: "translate3d(0, -10px, 0)" } },
        cue: { "0%": { transform: "scaleY(0)", transformOrigin: "top" }, "50%": { transform: "scaleY(1)", transformOrigin: "top" }, "51%": { transform: "scaleY(1)", transformOrigin: "bottom" }, "100%": { transform: "scaleY(0)", transformOrigin: "bottom" } },
      },
      animation: {
        rise: "rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) both",
        fade: "fade 1s cubic-bezier(0.22, 1, 0.36, 1) both",
        modal: "modal 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        fadein: "fadein 0.4s ease both",
        float: "float 7s ease-in-out infinite",
        cue: "cue 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

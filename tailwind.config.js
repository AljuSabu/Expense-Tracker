/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: token("background"),
        card: token("card"),
        surface: token("surface"),
        foreground: token("foreground"),
        muted: token("muted"),
        border: token("border"),
        primary: {
          DEFAULT: token("primary"),
          tint: token("primary-tint"),
          foreground: token("primary-foreground"),
        },
        success: { DEFAULT: token("success"), tint: token("success-tint") },
        warning: { DEFAULT: token("warning"), tint: token("warning-tint") },
        danger: { DEFAULT: token("danger"), tint: token("danger-tint") },
      },
    },
  },
  plugins: [],
};

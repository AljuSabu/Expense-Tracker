/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#2563eb", tint: "#dbeafe" },
        background: "#f3f4f6",
        muted: "#6b7280",
      },
    },
  },
  plugins: [],
};

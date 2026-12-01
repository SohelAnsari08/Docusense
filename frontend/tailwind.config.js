/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        "pure-white": "#ffffff",
        "ice-white": "#f8fafc",
        "cloud-gray": "#f1f5f9",
        "midnight-navy": "#0f172a",
        "charcoal-navy": "#1e293b",

        "royal-indigo": "#4f46e5",
        "deep-cobalt": "#4338ca",
        "lavender-mist": "#eef2ff",
        "electric-violet": "#7c3aed",

        "dark-slate": "#334155",
        "steel-gray": "#64748b",
        "silver-gray": "#94a3b8",
        "pebble-gray": "#e2e8f0",

        "mint-cream": "#ecfdf5",
        "emerald-green": "#047857",
        "seafoam-mint": "#a7f3d0",

        "soft-dew": "#f0fdf4",
        "forest-green": "#15803d",
        "pastel-sage": "#bbf7d0",

        "warm-cream": "#fffbeb",
        "amber-ochre": "#b45309",
        "soft-marigold": "#fde68a",

        "blush-pink": "#fff1f2",
        "crimson-rose": "#be123c",
        "petal-pink": "#fecdd3",
      },
    },
  },
  plugins: [],
};
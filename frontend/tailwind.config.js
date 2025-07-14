import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      "pastel",
      "coffee",
      "forest",
      "synthwave",
      "retro",
      "cyberpunk",
      "luxury",
      "autumn",
      "valentine",
      "aqua",
      "business",
      "dracula",
      "night",
    ],
  },
}
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Adjust paths to match your project files
  ],
  theme: {
    extend: {
      colors: {
        alabaster: '#F8F7F3',      // Warm Stone Off-White (Matches your logo background)
        sand: '#EFEDE6',           // Soft Warm Stone (Secondary Surface / Cards)
        espresso: '#222629',       // Deep Charcoal Slate (Matches the "D" in your logo)
        slateWarm: '#52585D',      // Muted Charcoal Gray (Descriptions & Body Text)
        terracotta: '#1A96B2',     // Rich Brand Teal (Accessible primary buttons & highlights)
        terracottaDark: '#13768C', // Deep Ocean Teal (Button Hover state)
        champagne: '#26B6D4',      // Exact Logo Cyan-Teal (Logo dot, glowing accents & tags)
        taupe: '#DFDDD4',          // Warm Stone Border (Subtle Hairline Dividers)
      },
      maxWidth: {
        container: '1120px',
      },
      boxShadow: {
        editorial: '0 10px 30px -10px rgba(31, 27, 24, 0.06)',
      },
    },
  },
  plugins: [],
}

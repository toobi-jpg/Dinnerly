module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#b8130e",
        primaryContainer: "#dc3225",
        surface: "#fff8f5",
        surfaceContainer: "#f5ece7",
        surfaceContainerLow: "#fbf2ed",
        surfaceContainerLowest: "#ffffff",
        surfaceContainerHighest: "#ebe0da",
        onSurface: "#1E1B18",
        onSurfaceVariant: "#5c403c",
        tertiary: "#e6dcd8",
        onTertiary: "#332726",
      },
      boxShadow: {
        editorial: "0 12px 32px rgba(30, 27, 24, 0.06)",
      },
      borderRadius: {
        "editorial-lg": "24px",
        "editorial-md": "12px",
      },
      letterSpacing: {
        "editorial-tight": "-0.02em",
      }
    },
  },
  plugins: [],
};

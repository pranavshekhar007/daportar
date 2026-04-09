/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#142019",
        moss: "#254A36",
        sage: "#7CA46C",
        mist: "#EDF4EC",
        cloud: "#F8FBF8",
      },
      boxShadow: {
        soft: "0 18px 44px rgba(18, 38, 28, 0.08)",
        float: "0 28px 80px rgba(28, 48, 35, 0.14)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "eco-grid":
          "radial-gradient(circle at 1px 1px, rgba(124, 164, 108, 0.12) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

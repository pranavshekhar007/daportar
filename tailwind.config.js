/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#211F1E",
        moss: "#B03629",
        sage: "#D03D2D",
        mist: "#F4EDE9",
        cloud: "#FCF7F3",
      },
      boxShadow: {
        soft: "0 18px 44px rgba(33, 31, 30, 0.08)",
        float: "0 28px 80px rgba(33, 31, 30, 0.14)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "eco-grid":
          "radial-gradient(circle at 1px 1px, rgba(208, 61, 45, 0.12) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
//추후 수정 예정
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      spacing: {
        headerHeight: "88px",
        headerHeightMo: "56px",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        themeWhite: "$themeWhite",
        themeBlack: "$themeBlack",
        themeGrey: "$themeGrey",
        themeLGrey: "$themeLGrey",
        themeGray82: "$themeGray82",
        themeGrayCC: "$themeGrayCC",
        themeDarkGreen: "$themeDarkGreen",
        themeRed: "$themeRed",
        themeBlue: "$themeBlue",
        white: "$white",
        black: "$black",
      },
      fontSize: {
        h1: "var(--font-size-h1)",
        h2: "var(--font-size-h2)",
        h3: "var(--font-size-h3)",
        title1: "var(--font-size-title1)",
        title2: "var(--font-size-title2)",
        body1: "var(--font-size-body1)",
        body2: "var(--font-size-body2)",
        body3: "var(--font-size-body3)",
        subtext: "var(--font-size-subtext)",
        button: "var(--font-size-button)",
      },
      lineHeight: {
        h1: "var(--line-height-h1)",
        h2: "var(--line-height-h2)",
        h3: "var(--line-height-h3)",
        title1: "var(--line-height-title1)",
        title2: "var(--line-height-title2)",
        body1: "var(--line-height-body1)",
        body2: "var(--line-height-body2)",
        body3: "var(--line-height-body3)",
        subtext: "var(--line-height-subtext)",
        button: "var(--line-height-button)",
      },
      letterSpacing: {
        h1: "var(--letter-spacing-h1)",
        h2: "var(--letter-spacing-h2)",
        h3: "var(--letter-spacing-h3)",
        title1: "var(--letter-spacing-title1)",
        title2: "var(--letter-spacing-title2)",
        body1: "var(--letter-spacing-body1)",
        body2: "var(--letter-spacing-body2)",
        body3: "var(--letter-spacing-body3)",
        subtext: "var(--letter-spacing-subtext)",
        button: "var(--letter-spacing-button)",
      },
    },
    screens: {
      sm: "640px",
      // => @media (min-width: 640px) { ... }
      md: "768px",
      // => @media (min-width: 768px) { ... }
      lg: "1024px",
      // => @media (min-width: 1024px) { ... }
      xl: "1280px",
      // => @media (min-width: 1280px) { ... }
      "2xl": "1440px",
      // => @media (min-width: 1440px) { ... }
      "3xl": "1920px",
      // => @media (min-width: 1920px) { ... }
    },
    fontFamily: {
      inter: "Inter",
    },
  },
  plugins: [],
};

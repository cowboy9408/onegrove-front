/** @type {import('tailwindcss').Config} */
//추후 수정 예정
module.exports = {
  content: [
    // "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      spacing: {
        //추후 수정 가능
        headerHeight: "88px",
        headerHeightMo: "56px",
      },
      backgroundImage: {
        //추후 수정 가능
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        themeWhite: "#E6E2E1",
        themeBlack: "#3C3A34",
        themeGrey: "#9B9691",
        themeLGrey: "#D2CDC7",
        themeGray82: "#828282",
        themeGrayCC: "#ccc",
        themeGray66: "#666",
        themeDarkGreen: "#1F2823",
        themeRed: "#f01717",
        themeBlue: "#004eff",
        white: "#fff",
        black: "#111111",
      },
      opacity: {
        six: "60%",
      },
      fontSize: {
        h1: "var(--font-size-h1)",
        h2: "var(--font-size-h2)",
        h3: "var(--font-size-h3)",
        title1: "var(--font-size-title1)",
        title2: "var(--font-size-title2)",
        title3: "var(--font-size-title3)",
        body1: "var(--font-size-body1)",
        body2: "var(--font-size-body2)",
        body3: "var(--font-size-body3)",
        body4: "var(--font-size-body4)",
        body5: "var(--font-size-body5)",
      },
      lineHeight: {
        h1: "var(--line-height-h1)",
        h2: "var(--line-height-h2)",
        h3: "var(--line-height-h3)",
        title1: "var(--line-height-title1)",
        title2: "var(--line-height-title2)",
        title3: "var(--line-height-title3)",
        body1: "var(--line-height-body1)",
        body2: "var(--line-height-body2)",
        body3: "var(--line-height-body3)",
        body4: "var(--line-height-body3)",
        body5: "var(--line-height-body5)",
      },
      letterSpacing: {
        h1: "var(--letter-spacing-h1)",
        h2: "var(--letter-spacing-h2)",
        h3: "var(--letter-spacing-h3)",
        title1: "var(--letter-spacing-title1)",
        title2: "var(--letter-spacing-title2)",
        title3: "var(--letter-spacing-title3)",
        body1: "var(--letter-spacing-body1)",
        body2: "var(--letter-spacing-body2)",
        body3: "var(--letter-spacing-body3)",
        body4: "var(--letter-spacing-body4)",
        body5: "var(--letter-spacing-body5)",
        chap64: "var(--letter-spacing-chap64)", //64px -2% > 0.08rem
      },
    },
    screens: {
      //모바일 디자인 나온 후 추후 수정 가능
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
      chap: "ChapRegular",
    },
  },
  plugins: [],
};

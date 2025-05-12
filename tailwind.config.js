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
        black: "#000",
      },
      opacity: {
        six: "60%",
      },
      fontSize: {
        h1: "var(--font-size-44)",
        h2: "var(--font-size-40)",
        h3: "var(--font-size-36)",
        title1: "var(--font-size-32)",
        title2: "var(--font-size-30)",
        title3: "var(--font-size-28)",
        body1: "var(--font-size-26)",
        body2: "var(--font-size-24)",
        body3: "var(--font-size-22)",
        body4: "var(--font-size-20)",
        body5: "var(--font-size-18)",
      },
      lineHeight: {
        h1: "var(--line-height-h1)",
        h2: "var(--line-height-40)",
        h3: "var(--line-height-36)",
        title1: "var(--line-height-32)",
        title2: "var(--line-height-30)",
        title3: "var(--line-height-28)",
        body1: "var(--line-height-26)",
        body2: "var(--line-height-24)",
        body3: "var(--line-height-22)",
        body4: "var(--line-height-22)",
        body5: "var(--line-height-18)",
      },
      letterSpacing: {
        h1: "var(--letter-spacing-h1)",
        h2: "var(--letter-spacing-40)",
        h3: "var(--letter-spacing-36)",
        title1: "var(--letter-spacing-32)",
        title2: "var(--letter-spacing-30)",
        title3: "var(--letter-spacing-28)",
        body1: "var(--letter-spacing-26)",
        body2: "var(--letter-spacing-24)",
        body3: "var(--letter-spacing-22)",
        body4: "var(--letter-spacing-20)",
        body5: "var(--letter-spacing-18)",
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

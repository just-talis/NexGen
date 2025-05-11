import localFont from "next/font/local";

export const ClashDisplay = localFont({
  // Define a css variable to use down the line --> e.g. font-family: var(--my-custom-font)
  variable: "--clashDisplay",
  // Define variants for your font.
  // weight = "font-weight". will use the matching variant when you
  // set font-weight CSS prop on your text elements
  src: [
    {
      path: "../public/fonts/ClashDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/fonts/ClashDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/fonts/ClashDisplay-Semibold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

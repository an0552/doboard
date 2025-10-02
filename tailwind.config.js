/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.html"], // ✅ HTML 파일이 있는 위치
  theme: {
    extend: {
      fontFamily: {
        sans: ["Open Sans", "sans-serif"],
        nanum: ["NanumSquareNeo", "sans-serif"],
      },
    },
  },
  plugins: [],
}
import "./globals.css";
import "../style/common.scss";
export const metadata = {
  title: "One Grove",
  description: "One Grove 프론트 페이지",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

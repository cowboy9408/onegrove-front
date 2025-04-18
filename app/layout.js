import "./globals.css";
import "@/style/common.scss";

export const metadata = {
  title: "One Grove",
  description: "원그로브(One Grove)는 국내 최대 규모의 오피스, 프리미엄 어메니티, 숲과 정원, 쇼핑몰이 어우러진 새로운 오피스 라이프스타일을 경험해보세요.",
  keywords: "원그로브(One Grove),원그로브, onegrove, 마곡 원그로브, 원그로브몰, onegrove mall, one grove,one grove mall"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

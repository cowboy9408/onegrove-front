import "./globals.css";
import "@/style/common.scss";

export const metadata = {
  title: "One Grove",
  description: "당신의 가능성이 자라나는 숲, 원그로브에서 일과 쉼이 공존하는 새로운 라이프스타일을 경험해 보세요.",
  keywords: "원그로브(One Grove),원그로브, onegrove, 마곡 원그로브, 원그로브몰, onegrove mall, one grove,one grove mall",
  images: [
    {
      url: 'https://www.onegrove.kr/images/share.png',
      alt: 'One Grove',
    },
  ],
  openGraph: {
    title: "One Grove",
    description: "당신의 가능성이 자라나는 숲, 원그로브에서 일과 쉼이 공존하는 새로운 라이프스타일을 경험해 보세요.",
    keywords: "원그로브(One Grove),원그로브, onegrove, 마곡 원그로브, 원그로브몰, onegrove mall, one grove,one grove mall",
    images: [
      {
        url: 'https://www.onegrove.kr/images/share.png',
        alt: 'One Grove',
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

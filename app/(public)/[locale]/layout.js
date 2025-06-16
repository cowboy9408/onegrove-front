import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import Footer from "../../layouts/public/Footer";
import Header from "../../layouts/public/Header";
import { LoginModalProvider } from "@/app/context/LoginModalProvider";
import { PwChangeModalProvider } from "@/app/context/PwChangeModalProvider";
import { Pw30DaysChangeModalProvider } from "@/app/context/Pw30DaysChangeModalProvider";

export async function generateStaticParams() {
  return ["ko", "en"].map((locale) => ({ locale }));
}

export async function generateMetadata({ params: { locale } }) {
  const messages = await getMessages();

  const metaByLocale = {
    ko: {
      title: "One Grove",
      description:
        "당신의 가능성이 자라나는 숲, 원그로브에서 일과 쉼이 공존하는 새로운 라이프스타일을 경험해 보세요.",
      ogdescription:
        "당신의 가능성이 자라나는 숲, 원그로브에서 일과 쉼이 공존하는 새로운 라이프스타일을 경험해 보세요.",
      keywords:
        "원그로브(One Grove),원그로브, onegrove, 마곡 원그로브, 원그로브몰, onegrove mall, one grove,one grove mall",
    },
    en: {
      title: "One Grove",
      description:
        "Discover a new office lifestyle where work and play coexist at One Grove",
      ogdescription: "One Grove, the only forest that will change your day",
      keywords:
        "One Grove, onegrove, Magok One Grove, One Grove Mall, onegrove mall, one grove, one grove mall",
    },
  };

  const metadata = metaByLocale[locale] || metaByLocale["ko"]; // fallback

  return {
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    verification: {
      google: "cPbbtrQOfwsuytFmHTdj2N-cHy-ulOQDo02nrVA4Yn8",
      other: {
        "naver-site-verification": "e2d85209190642cdf921c4c196c323f109eaf058",
      },
    },
    images: [
      {
        url: "https://www.onegrove.kr/images/share.png",
        alt: metadata.title,
      },
    ],
    openGraph: {
      title: metadata.title,
      description: metadata.ogdescription,
      keywords: metadata.keywords,
      images: [
        {
          url: "https://www.onegrove.kr/images/share.png",
          alt: metadata.title,
        },
      ],
    },
  };
}

export default async function RootLayout({ children, params: { locale } }) {
  const messages = await getMessages();

  setRequestLocale(locale);

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Header locale={locale} />
          <LoginModalProvider>
            <PwChangeModalProvider>
              <Pw30DaysChangeModalProvider>
                <main className="min-h-[calc(100vh-320px)] overflow-hidden lg:min-h-[calc(100vh-294px)]">
                  {children}
                </main>
              </Pw30DaysChangeModalProvider>
            </PwChangeModalProvider>
          </LoginModalProvider>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

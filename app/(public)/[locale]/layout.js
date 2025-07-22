import { routing } from "@/i18n/routing";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Footer from "../../layouts/public/Footer";
import Header from "../../layouts/public/Header";
import Script from "next/script";

export async function generateStaticParams() {
  return ["ko", "en"].map((locale) => ({ locale }));
}
export const viewport = {
  width: "device-width",
  initialScale: 1.0,
  maximumScale: 5.0,
};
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
        {/*Google Tag Manager*/}
        <Script
          id={"gtm-script"}
          dangerousslySetInnerHtml={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-WGD294FS');`,
          }}
        />
        {/*End Google Tag Manager*/}

        {/*Google Tag Manager (noscript)*/}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WGD294FS"
            height="0"
            width="0"
            style={{display:"none", visibility:"hidden"}}
          ></iframe>
        </noscript>
        {/*End Google Tag Manager (noscript)*/}
        <NextIntlClientProvider messages={messages}>
          <Header locale={locale} />
          <main className="min-h-[calc(100vh-320px)] overflow-hidden lg:min-h-[calc(100vh-294px)]">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

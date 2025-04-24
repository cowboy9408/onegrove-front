import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import Footer from "../../layouts/public/Footer";
import Header from "../../layouts/public/Header";

export async function generateStaticParams() {
  return ["ko", "en"].map((locale) => ({ locale }));
}

export async function generateMetadata({ params: { locale } }) {
  const messages = await getMessages();
  return {
    title: messages("metadata.title"),
    description: messages("metadata.description"),
    keywords: messages("metadata.keywords"),
    verification: {
      google: "cPbbtrQOfwsuytFmHTdj2N-cHy-ulOQDo02nrVA4Yn8",
      other: {
        'naver-site-verification': "d8c8d5fb32b35f427e9aab973484c40b52992ca3",
      },
    },
    images: [
      {
        url: 'https://www.onegrove.kr/images/share.png',
        alt: 'One Grove',
      },
    ],
    openGraph: {
      title: messages("metadata.title"),
      description: messages("metadata.ogdescription"),
      keywords: messages("metadata.keywords"),
      images: [
        {
          url: 'https://www.onegrove.kr/images/share.png',
          alt: 'One Grove',
        },
      ],
    },
  }
};

export default async function RootLayout({ children, params: { locale } }) {
  const messages = await getMessages();

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Header locale = { locale } />
          <main className="min-h-[calc(100vh-320px)]">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
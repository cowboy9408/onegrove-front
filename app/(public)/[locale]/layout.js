import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import Footer from "../../layouts/public/Footer";
import Header from "../../layouts/public/Header";

export async function generateStaticParams() {
  return ["en", "ko"].map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params: { locale } }) {
  // 들어오는 'locale'이 유효한지 확인합니다.
  // console.log(routing, locale);
  if (!routing.locales.includes(locale)) {
    notFound();

    // console.log(locale);
  }

  setRequestLocale(locale);
  //console.log('locale', locale);

  // 클라이언트에게 모든 메시지를 제공합니다.
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <div>
      <NextIntlClientProvider messages={messages}>
        <Header />
        <main className=" min-h-[calc(100vh-320px)]">{children}</main>
        <Footer />
      </NextIntlClientProvider>
    </div>
  );
}

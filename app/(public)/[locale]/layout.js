import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import Footer from "../../layouts/public/Footer";
import Header from "../../layouts/public/Header";

export default async function RootLayout({
  children,
  params: {locale}
}) {
  // 들어오는 'locale'이 유효한지 확인합니다.
  if (!routing.locales.includes(locale)) {
    notFound();
  }

  // 클라이언트에게 모든 메시지를 제공합니다.
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <div>
      <NextIntlClientProvider messages={messages}>
        <Header />
        <main className="pt-[120px] min-h-[calc(100vh-320px)]">{children}</main>
        <Footer />
      </NextIntlClientProvider>
    </div>
  );
}


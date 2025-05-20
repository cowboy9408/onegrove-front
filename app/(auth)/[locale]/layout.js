import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "../../layouts/auth/Header";
import Sidebar from "../../layouts/auth/Sidebar";

export default async function AuthLayout({ children, params: { locale } }) {
  // 들어오는 'locale'이 유효한지 확인합니다.
  if (!routing.locales.includes(locale)) {
    notFound();
  }

  // 클라이언트에게 모든 메시지를 제공합니다.
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <div style={{ display: "flex" }}>
            <Sidebar />
            <main style={{ flex: 1 }}>{children}</main>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

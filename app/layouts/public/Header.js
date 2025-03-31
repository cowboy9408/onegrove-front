"use client";
import Image from 'next/image'
import { parseJwt } from "@/app/lib/jwtUtils";
import { useAuthStore } from "@/app/store/auth";
import { Link } from "@/i18n/routing"
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export default function Header() {
  const t = useTranslations();
  const accessToken = useAuthStore((state) => state.accessToken);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (accessToken) {
      const claims = parseJwt(accessToken);
      setUser(claims);
    }
  }, [accessToken]);

  return (
    <header className="h-[120px]">
      <nav
        className="flex justify-between my-[30px] mx-[100px]"
      >
        <ul className="flex leading-[60px] gap-[64px] items-center">
          <li><Link href="/"><Image src="/images/logo_black.svg" width={119} height={60} alt={'logo'} /></Link></li>
          <li><Link href="/">{t("header.menu.whatson")}</Link></li>
          <li><Link href="/">{t("header.menu.lifestyle")}</Link></li>
          <li><Link href="/">{t("header.menu.work")}</Link></li>
          <li><Link href="/">{t("header.menu.about")}</Link></li>
        </ul>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <Link href="/about">{t("header.menu.about")}</Link>
          {user ? (
            <>
              <Link href="/dashboard">관리</Link>
              <span>{user.email}</span>
            </>
          ) : (
            <Link href="/login">{t("header.menu.login")}</Link>
          )}
        </div>
      </nav>
    </header>
  );
}

"use client";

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
    <header style={{ height: "36px", borderBottom: "1px solid green" }}>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "0px 20px",
          height: "100%",
        }}
      >
        <div>
          <Link href="/">{t("header.logo")}</Link>
        </div>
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

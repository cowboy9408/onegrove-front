"use client";
import Image from "next/image";
import { parseJwt } from "@/app/lib/jwtUtils";
import { useAuthStore } from "@/app/store/auth";
import { Link } from "@/i18n/routing";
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
    <header className="fixed left-0 top-0 w-full border-b border-b-themeGrayCC bg-white z-50">
      <nav className="flex justify-between mx-[100px] h-[120px]">
        <ul className="flex leading-[120px] gap-[64px] items-center">
          <li>
            <Link href="/">
              <Image
                src="/images/logo_black.svg"
                width={119}
                height={60}
                alt={"logo"}
              />
            </Link>
          </li>
          <li>
            <Link href="/whatson">{t("header.menu.whatson")}</Link>
          </li>
          <li>
            <Link href="/lifestyle">{t("header.menu.lifestyle")}</Link>
          </li>
          <li>
            <Link href="/work">{t("header.menu.work")}</Link>
          </li>
          <li>
            <Link href="/about">{t("header.menu.about")}</Link>
          </li>
        </ul>
        <ul className="flex leading-[60px] gap-[36px] items-center my-[30px]">
          <li>
            KR
            <Image
              src="/images/icon/icon_select_black.svg"
              width={16}
              height={16}
              alt={"icon select"}
              className="inline-block align-middle ml-[10px]"
            />
          </li>
          {/* <li className="flex gap-[24px] items-center">
            <Link
              href="/leasing"
              className="
              relative border border-[#3C3A34] rounded-[4px] py-[9px] px-[25px] text-[#3C3A34] font-semibold text-[16px] overflow-hidden
              before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-[#3C3A34] before:z-[-1]
              hover:before:bottom-0 hover:text-[#fff] before:ease-in-out before:duration-200
            "
            >
              {t("header.menu.leasing")}
            </Link>
            <Link
              href="/guestservice"
              className="
              relative border border-[#3C3A34] rounded-[4px] py-[9px] px-[25px] text-[#3C3A34] font-semibold text-[16px] overflow-hidden
              before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-[#3C3A34] before:z-[-1]
              hover:before:bottom-0 hover:text-[#fff] before:ease-in-out before:duration-200
            "
            >
              {t("header.menu.guestservice")}
            </Link>
          </li>
          <li>
            {user ? (
              <>
                <Link href="/dashboard">관리</Link>
                <span>{user.email}</span>
              </>
            ) : (
              <Link href="/login">{t("header.menu.login")}</Link>
            )}
          </li> */}
          <li className="flex gap-[24px] items-center">
            <Link href="/">
              <Image
                src="/images/icon/icon_place_black.svg"
                width={23}
                height={28}
                alt={"icon place"}
              />
            </Link>
            {/* <Link href="/">
              <Image
                src="/images/icon/icon_search_black.svg"
                width={30}
                height={30}
                alt={"icon search"}
              />
            </Link> */}
          </li>
        </ul>
      </nav>
    </header>
  );
}

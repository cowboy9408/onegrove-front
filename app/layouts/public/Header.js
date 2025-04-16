"use client";
import Image from "next/image";
import { parseJwt } from "@/app/lib/jwtUtils";
import { useAuthStore } from "@/app/store/auth";
import { Link } from "@/i18n/routing";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

export default function Header() {
  const t = useTranslations();
  const accessToken = useAuthStore((state) => state.accessToken);
  const [user, setUser] = useState(null);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const headerScrollUpDown = (e) => {
    const headerEle = document.querySelector(".header");
    const scrollTop = window?.scrollY;
    // 스크롤이 최상단에 있을 때는 header-down 클래스를 제거
    if (scrollTop <= 5) {
      headerEle?.classList.remove("header-down");
    } else {
      if (!isActive) {
        if (scrollTop > lastScrollTop) {
          headerEle?.classList.add("header-down");
        } else if (scrollTop < lastScrollTop) {
          headerEle?.classList.remove("header-down");
        }
      } else {
        headerEle?.classList.remove("header-down");
      }
    }

    // 마지막 스크롤 위치 업데이트
    setLastScrollTop(scrollTop);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMobile(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (accessToken) {
      const claims = parseJwt(accessToken);
      setUser(claims);
    }
  }, [accessToken]);

  useEffect(() => {
    window?.addEventListener("scroll", headerScrollUpDown);
    return () => {
      window?.removeEventListener("scroll", headerScrollUpDown);
    };
  }, [lastScrollTop, isActive]);

  // useEffect(() => {
  //   console.log(pathname);
  // }, [router, pathname]);

  return (
    <header
      className={`header fixed left-0 top-0 w-full ${lastScrollTop >= 5 || (isActive && isMobile) || pathname?.includes("lifestyle/") || pathname?.includes("whatson/") ? "border-b border-b-themeGrayCC bg-white" : ""} transition duration-300 ease-in-out z-50`}
    >
      <nav className="flex justify-between mx-[20px] h-[50px] xl:mx-[100px] xl:h-[120px]">
        <div className="flex items-center gap-[64px]">
          <div className="flex h-[50px] xl:h-[120px] items-center shrink-0">
            <Link href="/" onClick={() => setIsActive(false)}>
              <Image
                src={
                  lastScrollTop >= 5 ||
                  (isActive && isMobile) ||
                  pathname?.includes("lifestyle/") ||
                  pathname?.includes("whatson/")
                    ? "/images/logo_black.svg"
                    : "/images/logo_white.svg"
                }
                width={119}
                height={60}
                alt={"logo"}
                className={`w-[85px] xl:w-[119px] h-auto`}
              />
            </Link>
          </div>
          <ul
            className={`fixed ${isActive ? "left-0" : "left-[-100%]"} top-[51px] w-full h-full bg-white transition-left duration-500 ease-in-out z-50 xl:relative xl:left-auto xl:top-auto xl:bg-transparent xl:duration-0 flex flex-col xl:flex-row leading-[120px] xl:gap-[44px] xl:items-center`}
          >
            <li className="mx-[20px] h-[58px] xl:h-[38px] border-b border-b-themeGrayCC xl:mx-0 xl:border-b-0">
              <Link
                className={`xl:mb-[-2px] inline-block font-medium h-[58px] xl:h-[38px] text-[20px] leading-[58px] xl:leading-[38px] transition-border duration-300 ease-in-out xl:hover:border-b-[2px] xl:hover:border-b-themeBlack xl:px-[10px]
                  ${lastScrollTop >= 5 || (isActive && isMobile) || pathname?.includes("lifestyle/") || pathname?.includes("whatson/") ? "text-themeBlack" : "text-themeBlack xl:text-white xl:hover:border-b-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "hover:border-b-[4px] hover:border-b-themeBlack" : ""}
                  ${pathname?.includes("whatson") && lastScrollTop >= 5 ? "xl:border-b-[2px] xl:border-b-themeBlack" : ""}
                  ${pathname?.includes("whatson") && lastScrollTop < 5 ? "xl:border-b-[2px] xl:border-b-white" : ""}`}
                href="/whatson"
                onClick={() => setIsActive(false)}
              >
                {t("header.menu.whatson")}
              </Link>
            </li>
            <li className="mx-[20px] h-[58px] leading-[58px] border-b border-b-themeGrayCC xl:mx-0 xl:border-b-0 xl:h-auto xl:leading-[120px]">
              <Link
                className={`xl:mb-[-2px] inline-block font-medium h-[58px] xl:h-[38px] text-[20px] leading-[58px] xl:leading-[38px] transition-border duration-300 ease-in-out xl:hover:border-b-[2px] xl:hover:border-b-themeBlack xl:px-[10px]
                ${lastScrollTop >= 5 || (isActive && isMobile) || pathname?.includes("lifestyle/") || pathname?.includes("whatson/") ? "text-themeBlack" : "text-themeBlack xl:text-white xl:hover:border-b-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "hover:border-b-[4px] hover:border-b-themeBlack" : ""}
                  ${pathname?.includes("lifestyle") && lastScrollTop >= 5 ? "xl:border-b-[2px] xl:border-b-themeBlack" : ""}
                  ${pathname?.includes("lifestyle") && lastScrollTop < 5 ? "xl:border-b-[2px] xl:border-b-white" : ""}`}
                href="/lifestyle"
                onClick={() => setIsActive(false)}
              >
                {t("header.menu.lifestyle")}
              </Link>
            </li>
            <li className="mx-[20px] h-[58px] leading-[58px] border-b border-b-themeGrayCC xl:mx-0 xl:border-b-0 xl:h-auto xl:leading-[120px]">
              <Link
                className={`xl:mb-[-2px] inline-block font-medium h-[58px] xl:h-[38px] text-[20px] leading-[58px] xl:leading-[38px] transition-border duration-300 ease-in-out xl:hover:border-b-[2px] xl:hover:border-b-themeBlack xl:px-[10px]
                ${lastScrollTop >= 5 || (isActive && isMobile) || pathname?.includes("lifestyle/") || pathname?.includes("whatson/") ? "text-themeBlack" : "text-themeBlack xl:text-white xl:hover:border-b-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "hover:border-b-[4px] hover:border-b-themeBlack" : ""}
                  ${pathname?.includes("work") && lastScrollTop >= 5 ? "xl:border-b-[2px] xl:border-b-themeBlack" : ""}
                  ${pathname?.includes("work") && lastScrollTop < 5 ? "xl:border-b-[2px] xl:border-b-white" : ""}`}
                href="/work"
                onClick={() => setIsActive(false)}
              >
                {t("header.menu.work")}
              </Link>
            </li>
            <li className="mx-[20px] h-[58px] leading-[58px] border-b border-b-themeGrayCC xl:mx-0 xl:border-b-0 xl:h-auto xl:leading-[120px]">
              <Link
                className={`xl:mb-[-2px] inline-block font-medium h-[58px] xl:h-[38px] text-[20px] leading-[58px] xl:leading-[38px] transition-border duration-300 ease-in-out xl:hover:border-b-[2px] xl:hover:border-b-themeBlack xl:px-[10px]
                  ${lastScrollTop >= 5 || (isActive && isMobile) || pathname?.includes("lifestyle/") || pathname?.includes("whatson/") ? "text-themeBlack" : "text-themeBlack xl:text-white xl:hover:border-b-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "hover:border-b-[4px] hover:border-b-themeBlack" : ""}
                  ${pathname?.includes("about") && lastScrollTop >= 5 ? "xl:border-b-[2px] xl:border-b-themeBlack" : ""}
                  ${pathname?.includes("about") && lastScrollTop < 5 ? "xl:border-b-[2px] xl:border-b-white" : ""}`}
                href="/about"
                onClick={() => setIsActive(false)}
              >
                {t("header.menu.about")}
              </Link>
            </li>
          </ul>
        </div>

        <ul className="flex leading-[50px] xl:leading-[60px] gap-[16px] xl:gap-[36px] items-center xl:my-[30px]">
          {/* <li className={`font-medium text-[16px] xl:text-[18px] ${(lastScrollTop >= 5 || (isActive && isMobile)) ? 'text-themeBlack' : 'text-white'}`}>
            KR
            <Image
              src={(lastScrollTop >= 5 || (isActive && isMobile)) ? '/images/icon/icon_select_black.svg' : '/images/icon/icon_select_white.svg'}
              width={16}
              height={16}
              alt={"icon select"}
              className="hidden xl:inline-block align-middle xl:ml-[10px]"
            />
          </li> */}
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
          <li className="flex gap-[16px] xl:gap-[24px] items-center">
            <Link href="/about" onClick={() => setIsActive(false)}>
              <Image
                src={
                  lastScrollTop >= 5 ||
                  (isActive && isMobile) ||
                  pathname?.includes("lifestyle/") ||
                  pathname?.includes("whatson/")
                    ? "/images/icon/icon_place_black.svg"
                    : "/images/icon/icon_place_white.svg"
                }
                width={23}
                height={28}
                alt={"icon place"}
                className={`w-[15px] xl:w-[23px] h-auto`}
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
            <button className="block xl:hidden">
              <Image
                src={
                  lastScrollTop >= 5 ||
                  (isActive && isMobile) ||
                  pathname?.includes("lifestyle/") ||
                  pathname?.includes("whatson/")
                    ? "/images/icon/icon_menu_black.svg"
                    : "/images/icon/icon_menu.svg"
                }
                width={24}
                height={24}
                alt={"icon place"}
                className={isActive ? "hidden" : "block"}
                onClick={() => setIsActive(true)}
              />
              <Image
                src={"/images/icon/icon_menu_close.svg"}
                width={24}
                height={24}
                alt={"icon place"}
                className={isActive ? "block" : "hidden"}
                onClick={() => setIsActive(false)}
              />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

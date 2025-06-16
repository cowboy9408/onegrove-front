"use client";
import Image from "next/image";
import { parseJwt } from "@/app/lib/jwtUtils";
import { useAuthStore } from "@/app/store/auth";
import { Link } from "@/i18n/routing";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import LanguageSwitcher from "@/app/components/common/LanguageSwitcher/index.js";

export default function Header() {
  const dict = useTranslations();
  const accessToken = useAuthStore((state) => state.accessToken);
  const [user, setUser] = useState(null);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [isScrollUp, setIsScrollUp] = useState(false);
  const [isCurrentDetail, setIsCurrentDetail] = useState(false);
  const [currentPage, setCurrentPage] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();

  const headerScrollUpDown = (e) => {
    const headerEle = document.querySelector(".header");
    const scrollTop = window?.scrollY;
    // 스크롤이 최상단에 있을 때는 header-down 클래스를 제거
    if (scrollTop < 600) {
      setIsScrollUp(false);
    } else {
      if (!isActive) {
        if (scrollTop > lastScrollTop) {
          setIsScrollUp(true);
        } else if (scrollTop < lastScrollTop) {
          setIsScrollUp(false);
        }
      } else {
        setIsScrollUp(false);
      }
    }

    // 마지막 스크롤 위치 업데이트
    setLastScrollTop(scrollTop);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobile(false);
      } else {
        setIsMobile(true);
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
  }, [lastScrollTop, isActive, headerScrollUpDown]);

  useEffect(() => {
    // console.log(pathname);
    if (((pathname?.includes("grand-open") || pathname?.includes("map") || pathname?.includes("lifestyle/") || pathname?.includes("lifestyleApi/") || pathname?.includes("whatson_/") || (pathname?.includes("whatson/") && !pathname?.includes("whatson/pressmedia"))) || pathname?.includes("whatson/pressmedia/"))) {
      setIsCurrentDetail(true);
    } else {
      setIsCurrentDetail(false);
    }

    if (pathname?.includes("whatson")) {
      setCurrentPage("whatson");
    } else if (pathname?.includes("lifestyle")) {
      setCurrentPage("lifestyle");
    } else if (pathname?.includes("work")) {
      setCurrentPage("work");
    } else if (pathname?.includes("about")) {
      setCurrentPage("about");
    } else {
      setCurrentPage("");
    }
  }, [router, pathname]);

  return (
    <header
      className={`
        header fixed left-0 top-0 w-full before:content-[''] before:block before:absolute before:left-0 before:w-full before:h-full before:bg-themeBlack lg:before:bg-white before:z-[-1]
        transition-top ease-in-out before:transition-opacity before:duration-300 before:ease-in-out before:delay-0 z-50
        ${isScrollUp ? "lg:top-[-101px]" : "lg:top-0"}
        ${(lastScrollTop >= 5 || isCurrentDetail) && !(isActive && isMobile) ? "before:bg-white lg:before:bg-white" : "before:bg-themeBlack lg:before:bg-white"}
        ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail ? "before:opacity-1000 before:top-0 duration-300 delay-300" : "before:top-0 before:opacity-0 delay-0 duration-0"}
        ${isActive && isMobile ? "before:opacity-100 before:bg-themeBlack lg:before:bg-white" : ""}
      `}
    >
      <nav className="relative flex justify-between mx-[20px] h-[84px] lg:mx-[40px] lg:h-[100px] pt-[22px] lg:pt-[23px] z-1 delay-0 duration-0">
        <div className="flex items-center gap-[50px]">
          <div className="relative flex h-[50px] lg:h-[77px] items-center shrink-0 duration-0 delay-0">
            <Link href="/" onClick={() => setIsActive(false)}>
              <Image
                src={
                  (lastScrollTop >= 5 || isCurrentDetail) &&
                  !(isActive && isMobile)
                    ? "/images/logo_black.svg"
                    : "/images/logo_white.svg"
                }
                width={88}
                height={44}
                alt={"logo"}
                className={`w-[85px] lg:w-[88px] h-auto lg:h-auto duration-0 delay-0`}
              />
            </Link>
          </div>
          <ul
            className={`fixed ${isActive ? "left-0" : "left-[-100%]"} top-[84px] w-full h-full bg-themeBlack transition-left duration-500 ease-in-out z-50 lg:relative lg:left-auto lg:top-auto lg:bg-transparent lg:duration-0 delay-0 flex flex-col lg:flex-row leading-[120px] lg:gap-[28px] lg:items-center`}
          >
            <li className={`relative mx-[20px] h-[58px] leading-[58px] lg:leading-[50px] border-b border-b-white border-opacity-20 lg:border-b-themeGrayCC lg:border-opacity-100 lg:mx-0 lg:border-b-0 lg:h-auto`}>
              {/* group */}
              <Link
                className={`relative w-full lg:w-auto inline-block font-medium h-[37px] lg:h-[37px] text-f16 lg:text-f17 leading-[37px] lg:leading-[37px] lg:px-[10px]
                  before:content-[''] before:block before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-themeBlack before::z-1
                  before:transition-width before:duration-300 before:ease-in-out lg:hover:before:w-full
                  ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail ? "text-white lg:text-themeBlack" : "text-white lg:text-white before:bg-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "lg:hover:before:w-full before:bg-themeBlack" : ""}
                  ${(currentPage === "whatson" && lastScrollTop >= 5) || (currentPage === "whatson" && isCurrentDetail) ? "lg:before:w-full before:bg-themeBlack" : ""}
                  ${currentPage === "whatson" && lastScrollTop < 5 && !isCurrentDetail ? "lg:before:w-full before:bg-white" : ""}`}
                href="/whatson"
                onClick={() => setIsActive(false)}
              >
                {dict("header.menu.whatson")}
              </Link>

              <ul className="transform hidden opacity-0 bg-opacity-0 w-[195px] group-hover:block group-hover:opacity-100 group-hover:bg-opacity-100 transition-all ease-in-out duration-700
                absolute top-full left-[-12px] overflow-hidden bg-white rounded-[4px] p-[12px] border border-[##E6E2E1]">
                <li className={`text-left w-[171px] text-[16px] font-medium p-[10px] hover:bg-[#E6E2E180] bg-opacity-50`}>
                  <Link
                    className={`text-left`}
                    href="/whatson"
                    onClick={() => setIsActive(false)}
                  >
                    {dict("header.menu.event")}
                  </Link>
                </li>
                <li className={`text-left text-[16px] font-medium p-[10px] hover:bg-[#E6E2E180] bg-opacity-50`}>
                  <Link
                    className={`text-left`}
                    href="/whatson/pressmedia"
                    onClick={() => setIsActive(false)}
                  >
                    {dict("header.menu.pressmedia")}
                  </Link>
                </li>
              </ul>
            </li>
            <li className="relative mx-[20px] h-[58px] leading-[58px] lg:leading-[50px] border-b border-b-white border-opacity-20 lg:border-b-themeGrayCC lg:border-opacity-100 lg:mx-0 lg:border-b-0 lg:h-auto">
              <Link
                className={`relative w-full lg:w-auto inline-block font-medium h-[37px] lg:h-[37px] text-f16 lg:text-f17 leading-[37px] lg:leading-[37px] lg:px-[10px]
                  before:content-[''] before:block before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-themeBlack before::z-1
                  before:transition-width before:duration-300 before:ease-in-out lg:hover:before:w-full
                  ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail ? "text-white lg:text-themeBlack" : "text-white lg:text-white before:bg-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "lg:hover:before:w-full before:bg-themeBlack" : ""}
                  ${(currentPage === "lifestyle" && lastScrollTop >= 5) || (currentPage === "lifestyle" && isCurrentDetail) ? "lg:before:w-full before:bg-themeBlack" : ""}
                  ${currentPage === "lifestyle" && lastScrollTop < 5 && !isCurrentDetail ? "lg:before:w-full before:bg-white" : ""}`}
                href="/lifestyle"
                onClick={() => setIsActive(false)}
              >
                {dict("header.menu.lifestyle")}
              </Link>
            </li>

            {/* { currentLocale !== 'en' && ( */}
            <li className="relative mx-[20px] h-[58px] leading-[58px] lg:leading-[50px] border-b border-b-white border-opacity-20 lg:border-b-themeGrayCC lg:border-opacity-100 lg:mx-0 lg:border-b-0 lg:h-auto">
              <Link
                className={`relative w-full lg:w-auto inline-block font-medium h-[37px] lg:h-[37px] text-f16 lg:text-f17 leading-[37px] lg:leading-[37px] lg:px-[10px]
                    before:content-[''] before:block before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-themeBlack before::z-1
                    before:transition-width before:duration-300 before:ease-in-out lg:hover:before:w-full
                    ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail ? "text-white lg:text-themeBlack" : "text-white lg:text-white before:bg-white"}
                    ${lastScrollTop >= 5 || !isMobile ? "lg:hover:before:w-full before:bg-themeBlack" : ""}
                    ${(currentPage === "work" && lastScrollTop >= 5) || (currentPage === "work" && isCurrentDetail) ? "lg:before:w-full before:bg-themeBlack" : ""}
                    ${currentPage === "work" && lastScrollTop < 5 && !isCurrentDetail ? "lg:before:w-full before:bg-white" : ""}`}
                href="/work"
                onClick={() => setIsActive(false)}
              >
                {dict("header.menu.work")}
              </Link>
            </li>
            {/* )} */}
            <li className="relative mx-[20px] h-[58px] leading-[58px] lg:leading-[50px] border-b border-b-white border-opacity-20 lg:border-b-themeGrayCC lg:border-opacity-100 lg:mx-0 lg:border-b-0 lg:h-auto">
              <Link
                className={`relative w-full lg:w-auto inline-block font-medium h-[37px] lg:h-[37px] text-f16 lg:text-f17 leading-[37px] lg:leading-[37px] lg:px-[10px]
                  before:content-[''] before:block before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-themeBlack before::z-1
                  before:transition-width before:duration-300 before:ease-in-out lg:hover:before:w-full
                  ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail ? "text-white lg:text-themeBlack" : "text-white lg:text-white before:bg-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "lg:hover:before:w-full before:bg-themeBlack" : ""}
                  ${(currentPage === "about" && lastScrollTop >= 5) || (currentPage === "about" && isCurrentDetail) ? "lg:before:w-full before:bg-themeBlack" : ""}
                  ${currentPage === "about" && lastScrollTop < 5 && !isCurrentDetail ? "lg:before:w-full before:bg-white" : ""}`}
                href="/about"
                onClick={() => setIsActive(false)}
              >
                {dict("header.menu.about")}
              </Link>
            </li>
          </ul>
        </div>

        <ul className="flex leading-[50px] lg:leading-[60px] gap-[18px] lg:gap-[40px] items-center lg:my-[30px] duration-0 delay-0">
          <li
            className={`font-medium text-f16 lg:text-f18 ${(lastScrollTop >= 5 || isCurrentDetail) && !(isActive && isMobile) ? "text-themeBlack fill-themeBlack" : "text-white fill-white"}`}
          >
            <LanguageSwitcher />
          </li>
          {/* <li className="flex gap-[24px] items-center">
            <Link
              href="/leasing"
              className="
              relative border border-[#3C3A34] rounded-[4px] py-[9px] px-[25px] text-[#3C3A34] font-semibold text-f16 overflow-hidden
              before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-[#3C3A34] before:z-[-1]
              hover:before:bottom-0 hover:text-[#fff] before:ease-in-out before:duration-200
            "
            >
              {dict("header.menu.leasing")}
            </Link>
            <Link
              href="/guestservice"
              className="
              relative border border-[#3C3A34] rounded-[4px] py-[9px] px-[25px] text-[#3C3A34] font-semibold text-f16 overflow-hidden
              before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-[#3C3A34] before:z-[-1]
              hover:before:bottom-0 hover:text-[#fff] before:ease-in-out before:duration-200
            "
            >
              {dict("header.menu.guestservice")}
            </Link>
          </li>
          <li>
            {user ? (
              <>
                <Link href="/dashboard">관리</Link>
                <span>{user.email}</span>
              </>
            ) : (
              <Link href="/login">{dict("header.menu.login")}</Link>
            )}
          </li> */}
          <li className="flex gap-[16px] lg:gap-[24px] items-center">
            <Link href="/about" onClick={() => setIsActive(false)}>
              <Image
                src={
                  (lastScrollTop >= 5 || isCurrentDetail) &&
                  !(isActive && isMobile)
                    ? "/images/icon/icon_place_black2.svg"
                    : "/images/icon/icon_place_white2.svg"
                }
                width={24}
                height={24}
                alt={"icon place"}
                style={{ width: "auto" }}
                className={`w-[20px] lg:w-[24px] h-auto duration-0 delay-0`}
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
            <button className="block lg:hidden">
              <Image
                src={
                  lastScrollTop >= 5 ||
                  (isActive && isMobile) ||
                  isCurrentDetail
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
                src={"/images/icon/icon_menu_close2.svg"}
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

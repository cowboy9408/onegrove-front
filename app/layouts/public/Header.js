"use client";
import Image from "next/image";
import { parseJwt } from "@/app/lib/jwtUtils";
import { useAuthStore } from "@/app/store/auth";
import { Input } from "antd";
import { Link } from "@/i18n/routing";
import { useEffect, useState, useCallback } from "react";
import { debounce } from "next/dist/server/utils";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { setCookie, deleteCookie } from "cookies-next";
import LanguageSwitcher from "@/app/components/common/LanguageSwitcher/index.js";
import useSWR from "swr";
import { invalidateOnAuthChange } from "@/app/lib/swrUtils";
import { isNativeApp } from "@/app/lib/nativeBridge";
import searchBlack from "@images/icon/ic-search.svg";
import "./style.scss";

const fetchUser = async () => {
  const token = await useAuthStore.getState().getAccessToken();
  if (!token) {
    useAuthStore.getState().removeAccessToken();
  }

  useAuthStore.getState().setAccessToken(token);
};

export default function Header() {
  const dict = useTranslations();
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const userInfo = useAuthStore((state) => state.userInfo);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);
  const [user, setUser] = useState(null);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrollUp, setIsScrollUp] = useState(false);
  const [isCurrentDetail, setIsCurrentDetail] = useState(false);
  const [currentPage, setCurrentPage] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(0);
  const [keyword, setKeyword] = useState("");

  const headerScrollUpDown = useCallback(
    (e) => {
      const scrollTop = window?.scrollY;

      if (scrollTop < 600) {
        setIsScrollUp(false);
      } else {
        if (!isActive) {
          setIsScrollUp(scrollTop < lastScrollTop ? false : true);
        } else {
          setIsScrollUp(false);
        }
      }
      setLastScrollTop(scrollTop);
    },
    [lastScrollTop, isActive],
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
    });
  };

  const handleSearch = useCallback(
    debounce((val) => {
      router.push(`/search?keyword=${val}`, {
        scroll: false,
      });
    }, 1000), // 500ms 딜레이 적용
    [currentLocale, router],
  );

  const onSearchKeyUp = useCallback(
    (e) => {
      setKeyword(e.currentTarget.value);
      // if (e.key === 'Enter') {
      //   handleSearch(e.currentTarget.value);
      // }
    },
    [handleSearch],
  );

  useEffect(() => {
    setCookie("locale", currentLocale);
  }, [currentLocale]);

  // 인앱브라우저 여부 확인 및 콘솔 출력
  useEffect(() => {
    const nativeAppStatus = isNativeApp();
    if (nativeAppStatus) {
      console.log('Running in Native App', nativeAppStatus);
    } else {
      console.log('Running in Web browser', nativeAppStatus);
    }
  }, []);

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
    if (!hasHydrated) return;

    if (accessToken) {
      const claims = parseJwt(accessToken);
      setUser(claims);
      // console.log(userInfo);
    } else {
      setUser(null);
    }
  }, [hasHydrated, accessToken]);

  const headerLogout = () => {
    try {
      removeAccessToken();
      setUser(null);
      // SWR 캐시 무효화하여 자동으로 데이터 재요청
      invalidateOnAuthChange();
      if (pathname?.includes("work/") && pathname !== "/work") {
        router.push(`/work`);
      }
      if (pathname?.includes("user")) {
        router.push(`/`);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", headerScrollUpDown);
    return () => {
      window.removeEventListener("scroll", headerScrollUpDown);
    };
  }, [headerScrollUpDown]);

  // visual 없이header가 바로 보여야할 pathList
  const DetailPathList = [
    "grand-open",
    "map",
    "lifestyle/",
    "whatson/pressmedia/",
    "whatson/details/",
    "whatson/stories/",
    "utils/",
    "search",
    "work/",
    "join",
    "user"
  ];

  useEffect(() => {
    console.log(pathname);
    const workNumberPattern = /^work\/\d+$/;
    if (
      DetailPathList.some((item) => pathname?.includes(item)) ||
      workNumberPattern.test(pathname) ||
      (pathname?.includes("whatson/") &&
        !pathname?.includes("whatson/pressmedia") &&
        !pathname?.includes("whatson/stories"))
    ) {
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

  useEffect(() => {
    const preventScroll = (e) => {
      e.preventDefault();
    };

    if (isSearchOpen) {
      // 휠, 터치, 키보드 스크롤 막기
      document.addEventListener("wheel", preventScroll, { passive: false });
      document.addEventListener("touchmove", preventScroll, { passive: false });
      document.addEventListener("keydown", (e) => {
        if (
          [
            "ArrowUp",
            "ArrowDown",
            "PageUp",
            "PageDown",
            "Home",
            "End",
            " ",
          ].includes(e.key)
        ) {
          e.preventDefault();
        }
      });
    } else {
      document.removeEventListener("wheel", preventScroll);
      document.removeEventListener("touchmove", preventScroll);
      document.removeEventListener("keydown", preventScroll);
    }

    return () => {
      document.removeEventListener("wheel", preventScroll);
      document.removeEventListener("touchmove", preventScroll);
      document.removeEventListener("keydown", preventScroll);
    };
  }, [isSearchOpen]);
  useSWR("auth", fetchUser);

  return (
    <header
      className={`
        header fixed left-0 top-0 w-full before:content-[''] before:block before:absolute before:left-0 before:w-full before:h-full before:bg-themeBlack before:z-[-1]
        transition-top ease-in-out before:transition-opacity before:duration-300 before:ease-in-out before:delay-0 z-50
        ${isScrollUp ? "lg:top-[-101px]" : "lg:top-0"}
        ${((lastScrollTop >= 5 || isCurrentDetail) && !(isActive && isMobile)) || isSearchOpen ? "before:bg-white lg:before:bg-white" : "before:bg-themeBlack lg:before:bg-white"}
        ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail || isSearchOpen ? "before:opacity-1000 before:top-0 duration-300 delay-300" : "before:top-0 before:opacity-0 delay-0 duration-0"}
        ${isActive && isMobile ? "before:opacity-100 before:bg-themeBlack lg:before:bg-white" : ""} 
      `}
    >
      <nav
        className={`relative flex justify-between mx-[20px] h-[84px] lg:mx-[40px] lg:h-[100px] pt-[22px] lg:pt-[23px] z-1 delay-0 duration-0 ${isScrollUp && "hidden"}`}
      >
        <div className="flex items-center gap-[50px] lg:gap-9">
          <div className="relative flex h-[50px] lg:h-[77px] items-center shrink-0 duration-0 delay-0">
            <Link
              href="/"
              onClick={() => {
                setIsActive(false);
                scrollToTop();
              }}
            >
              <Image
                src={
                  ((lastScrollTop >= 5 || isCurrentDetail) &&
                    !(isActive && isMobile)) ||
                  isSearchOpen
                    ? "/images/logo_black.svg"
                    : "/images/logo_white.svg"
                }
                width={88}
                height={44}
                alt={"logo"}
                className={`w-[85px] lg:w-[80px] xl:w-[88px] h-auto lg:h-auto duration-0 delay-0 mxl:w-[80px]`}
              />
            </Link>
          </div>
          <ul
            className={`fixed top-[84px] w-full h-[calc(100vh_-_83px)] lg:h-full bg-themeBlack transition-left duration-500 ease-in-out z-50 lg:relative lg:left-auto lg:top-auto lg:bg-transparent lg:duration-0 delay-0
              lg:flex lg:flex-row leading-[120px] lg:gap-[14px] xl:gap-[28px] lg:items-center overflow-y-auto pb-[74px] lg:overflow-visible lg:p-0
              ${isActive ? "left-0" : "left-[-100%]"} 
              `}
          >
            <li className="relative mx-[20px] min-h-[58px] lg:min-h-[50px] leading-[58px] lg:leading-[50px] border-b border-b-white border-opacity-20 lg:border-b-themeGrayCC lg:border-opacity-100 lg:mx-0 lg:border-b-0 lg:h-auto group">
              <Link
                className={`relative w-full lg:w-auto inline-block font-medium h-[37px] xlg:h-[37px] text-f16 xl:text-f17 leading-[37px] lg:leading-[37px] xl:px-[10px] lg:px-[6px]
                  before:content-[''] before:block before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-themeBlack before::z-1
                  before:transition-width before:duration-300 before:ease-in-out lg:hover:before:w-full
                  ${
                    lastScrollTop >= 5 ||
                    (isActive && isMobile) ||
                    isCurrentDetail ||
                    isSearchOpen
                      ? "text-white lg:text-themeBlack"
                      : "text-white lg:text-white before:bg-white"
                  }
                  ${lastScrollTop >= 5 || !isMobile ? "lg:hover:before:w-full before:bg-themeBlack" : ""}
                  ${(currentPage === "whatson" && lastScrollTop >= 5) || (currentPage === "whatson" && isCurrentDetail) ? "lg:before:w-full before:bg-themeBlack" : ""}
                  ${currentPage === "whatson" && lastScrollTop < 5 && !isCurrentDetail ? "lg:before:w-full before:bg-white" : ""}`}
                href="/whatson"
                onClick={() => {
                  setIsActive(false);
                  scrollToTop();
                }}
              >
                {dict("header.menu.whatson")}
              </Link>
              <button
                className={`absolute lg:hidden right-0 top-[19px] ${mobileMenuOpen === 1 ? "" : "rotate-180"} transition-transform duration-300 ease-in-out`}
                onClick={() => setMobileMenuOpen(mobileMenuOpen === 1 ? 0 : 1)}
              >
                <Image
                  src={"/images/icon/btn_nav_arrow.svg"}
                  width={20}
                  height={20}
                  alt={""}
                />
              </button>

              {/* 서브메뉴 */}
              <ul
                className={`transform lg:hidden group-hover:lg:block lg:opacity-0 lg:w-[195px] group-hover:lg:opacity-100 group-hover:lg:bg-opacity-100 transition-all ease-out duration-300  border-t-white border-opacity-20 
                lg:absolute lg:top-full lg:left-[-12px] overflow-hidden lg:bg-white lg:rounded-[4px] lg:p-[12px] lg:border lg:border-[#E6E2E1] lg:border-t-[#E6E2E1] lg:border-opacity-100 lg:max-h-[500px]
                ${mobileMenuOpen === 1 ? "max-h-100 py-[6px] border-t" : "max-h-0 py-0"}
              `}
              >
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/whatson"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.event")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/whatson/stories"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.stories")}
                  </Link>
                </li>
                {/* <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/whatson/neighborhood"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.neighborhood")}
                  </Link>
                </li> */}
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/whatson/pressmedia"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.pressmedia")}
                  </Link>
                </li>
              </ul>
            </li>
            <li className="relative mx-[20px] min-h-[58px] lg:min-h-[50px] leading-[58px] lg:leading-[50px] border-b border-b-white border-opacity-20 lg:border-b-themeGrayCC lg:border-opacity-100 lg:mx-0 lg:border-b-0 lg:h-auto group">
              <Link
                className={`relative w-full lg:w-auto inline-block font-medium h-[37px] lg:h-[37px] text-f16 xl:text-f17 leading-[37px] lg:leading-[37px] xl:px-[10px] lg:px-[6px]
                  before:content-[''] before:block before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-themeBlack before::z-1
                  before:transition-width before:duration-300 before:ease-in-out lg:hover:before:w-full
                  ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail || isSearchOpen ? "text-white lg:text-themeBlack" : "text-white lg:text-white before:bg-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "lg:hover:before:w-full before:bg-themeBlack" : ""}
                  ${(currentPage === "lifestyle" && lastScrollTop >= 5) || (currentPage === "lifestyle" && isCurrentDetail) || isSearchOpen ? "lg:before:w-full before:bg-themeBlack" : ""}
                  ${(currentPage === "lifestyle" && lastScrollTop < 5 && !isCurrentDetail) || isSearchOpen ? "lg:before:w-full before:bg-white" : ""}`}
                href="/lifestyle"
                onClick={() => {
                  setIsActive(false);
                  scrollToTop();
                }}
              >
                {dict("header.menu.lifestyle")}
              </Link>

              <button
                className={`absolute lg:hidden right-0 top-[19px] ${mobileMenuOpen === 1 ? "" : "rotate-180"} transition-transform duration-300 ease-in-out`}
                onClick={() => setMobileMenuOpen(mobileMenuOpen === 2 ? 0 : 2)}
              >
                <Image
                  src={"/images/icon/btn_nav_arrow.svg"}
                  width={20}
                  height={20}
                  alt={""}
                />
              </button>
              {/* 서브메뉴 */}
              <ul
                className={`transform lg:hidden group-hover:lg:block lg:opacity-0 lg:w-[195px] group-hover:lg:opacity-100 group-hover:lg:bg-opacity-100 transition-all ease-out duration-300  border-t-white border-opacity-20 
                lg:absolute lg:top-full lg:left-[-12px] overflow-hidden lg:bg-white lg:rounded-[4px] lg:p-[12px] lg:border lg:border-[#E6E2E1] lg:border-t-[#E6E2E1] lg:border-opacity-100 lg:max-h-[500px]
                ${mobileMenuOpen === 2 ? "max-h-100 py-[6px] border-t" : "max-h-0 py-0"}
              `}
              >
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/lifestyle"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.lifeAll")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/lifestyle?category=br0101"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.lifeShop")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/lifestyle?category=br0102"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.lifeEat")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/lifestyle?category=br0103"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.lifeWellness")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/lifestyle?category=br0104"
                    onClick={() => {
                      setIsActive(false);
                      scrollToTop();
                    }}
                  >
                    {dict("header.menu.lifeCulture")}
                  </Link>
                </li>
              </ul>
            </li>

            <li className="relative mx-[20px] min-h-[58px] lg:min-h-[50px] leading-[58px] lg:leading-[50px] border-b border-b-white border-opacity-20 lg:border-b-themeGrayCC lg:border-opacity-100 lg:mx-0 lg:border-b-0 lg:h-auto group">
              <Link
                className={`relative w-full lg:w-auto inline-block font-medium h-[37px] lg:h-[37px] text-f16 xl:text-f17 leading-[37px] lg:leading-[37px] xl:px-[10px] lg:px-[6px]
                    before:content-[''] before:block before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-themeBlack before::z-1
                    before:transition-width before:duration-300 before:ease-in-out lg:hover:before:w-full
                    ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail || isSearchOpen ? "text-white lg:text-themeBlack" : "text-white lg:text-white before:bg-white"}
                    ${lastScrollTop >= 5 || !isMobile ? "lg:hover:before:w-full before:bg-themeBlack" : ""}
                    ${(currentPage === "work" && lastScrollTop >= 5) || (currentPage === "work" && isCurrentDetail) ? "lg:before:w-full before:bg-themeBlack" : ""}
                    ${currentPage === "work" && lastScrollTop < 5 && !isCurrentDetail ? "lg:before:w-full before:bg-white" : ""}`}
                href="/work"
                onClick={() => {
                  setIsActive(false);
                  scrollToTop();
                }}
              >
                {dict("header.menu.work")}
              </Link>
              <button
                className={`absolute lg:hidden right-0 top-[19px] ${mobileMenuOpen === 3 ? "" : "rotate-180"} transition-transform duration-300 ease-in-out`}
                onClick={() => setMobileMenuOpen(mobileMenuOpen === 3 ? 0 : 3)}
              >
                <Image
                  src={"/images/icon/btn_nav_arrow.svg"}
                  width={20}
                  height={20}
                  alt={""}
                />
              </button>
              {/* 서브메뉴 */}
              <ul
                className={`transform lg:hidden group-hover:lg:block lg:opacity-0 lg:w-[195px] group-hover:lg:opacity-100 group-hover:lg:bg-opacity-100 transition-all ease-out duration-300  border-t-white border-opacity-20 
                lg:absolute lg:top-full lg:left-[-12px] overflow-hidden lg:bg-white lg:rounded-[4px] lg:p-[12px] lg:border lg:border-[#E6E2E1] lg:border-t-[#E6E2E1] lg:border-opacity-100 lg:max-h-[400px]
                ${mobileMenuOpen === 3 ? "max-h-100 py-[6px] border-t" : "max-h-0 py-0"}
              `}
              >
                <li
                  className={`text-left text-[16px] font-medium p-[10px] bg-opacity-50 transition-[display] delay-700`}
                >
                  <div
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                  >
                    {dict("header.menu.guestservice")}
                  </div>
                </li>
                <li
                  className={`text-left text-[14px] font-medium p-[10px] pl-[16px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack flex`}
                    href="/work/guestservices"
                    onClick={() => setIsActive(false)}
                  >
                    <span className="h-full">-&nbsp;</span>
                    {dict("header.menu.resister")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[14px] font-medium p-[10px] pl-[16px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack flex`}
                    href="/work/meetingroom"
                    onClick={() => setIsActive(false)}
                  >
                    <span className="h-full ">-&nbsp;&nbsp;</span>
                    {dict("header.menu.cabinet")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[14px] font-medium p-[10px] pl-[16px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack flex`}
                    href="/work/relaxroom"
                    onClick={() => setIsActive(false)}
                  >
                    <span className="h-full ">-&nbsp;&nbsp;</span>
                    {dict("header.menu.sleepingroom")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[14px] font-medium p-[10px] pl-[16px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack flex`}
                    href="/work/executiveroom"
                    onClick={() => setIsActive(false)}
                  >
                    <span className="h-full ">-&nbsp;&nbsp;</span>
                    {dict("header.menu.vipresister")}
                  </Link>
                </li>
                {/* <li
                  className={`text-left text-[14px] font-medium p-[10px] pl-[16px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/work/meetingroom"
                    onClick={() => setIsActive(false)}
                  >
                    - {dict("header.menu.amenity")}
                  </Link>
                </li> */}
              </ul>
            </li>

            <li className="relative mx-[20px] min-h-[58px] lg:min-h-[50px] leading-[58px] lg:leading-[50px] border-b border-b-white border-opacity-20 lg:border-b-themeGrayCC lg:border-opacity-100 lg:mx-0 lg:border-b-0 lg:h-auto group">
              <Link
                className={`relative w-full lg:w-auto inline-block font-medium h-[37px] lg:h-[37px] text-f16 xl:text-f17 leading-[37px] lg:leading-[37px] xl:px-[10px] lg:px-[6px]
                  before:content-[''] before:block before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-themeBlack before::z-1
                  before:transition-width before:duration-300 before:ease-in-out lg:hover:before:w-full
                  ${lastScrollTop >= 5 || (isActive && isMobile) || isCurrentDetail || isSearchOpen ? "text-white lg:text-themeBlack" : "text-white lg:text-white before:bg-white"}
                  ${lastScrollTop >= 5 || !isMobile ? "lg:hover:before:w-full before:bg-themeBlack" : ""}
                  ${(currentPage === "about" && lastScrollTop >= 5) || (currentPage === "about" && isCurrentDetail) ? "lg:before:w-full before:bg-themeBlack" : ""}
                  ${currentPage === "about" && lastScrollTop < 5 && !isCurrentDetail ? "lg:before:w-full before:bg-white" : ""}`}
                href="/about"
                onClick={() => {
                  setIsActive(false);
                  scrollToTop();
                }}
              >
                {dict("header.menu.about")}
              </Link>

              {/* 서브메뉴 */}
              {/* <ul
                className="transform lg:opacity-0 lg:w-[195px] group-hover:lg:opacity-100 group-hover:lg:bg-opacity-100 transition-all ease-out duration-300 border-t border-t-white border-opacity-20 py-[6px]
                lg:absolute lg:top-full lg:left-[-12px] overflow-hidden lg:bg-white lg:rounded-[4px] lg:p-[12px] lg:border lg:border-[#E6E2E1] lg:border-t-[#E6E2E1] lg:border-opacity-100"
              >
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/about"
                    onClick={() => setIsActive(false)}
                  >
                    {dict("header.menu.getting")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700`}
                >
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack`}
                    href="/about"
                    onClick={() => setIsActive(false)}
                  >
                    {dict("header.menu.contectus")}
                  </Link>
                </li>
              </ul> */}
            </li>
            {user && (
              <li className="lg:hidden pl-[20px] pb-[20px] pt-[32px]">
                <span className={`text-themeLGrey mr-3 ${(window?.location?.hostname === 'onegrove.kr' || window?.location?.hostname === 'www.onegrove.kr') ? "hidden" : ""}`}>{userInfo?.name || '사용자'}{currentLocale === "ko" && "님"}</span>
                <Link
                  className={`font-medium text-f14 cursor-pointer text-themeLGrey fill-white mr-3 ${(window?.location?.hostname === 'onegrove.kr' || window?.location?.hostname === 'www.onegrove.kr') ? "hidden" : ""}`}
                  href="/user"
                  onClick={() => setIsActive(false)}
                >
                  {dict("header.menu.profile")}
                </Link>
                <button
                  className={`font-medium text-f14 underline cursor-pointer text-themeLGrey fill-white`}
                  onClick={() => headerLogout()}
                >
                  {dict("header.menu.logout")}
                </button>
              </li>
            )}
          </ul>
        </div>

        <ul className="flex lg:gap-0 items-center duration-0 delay-0">
          {user && (
            <li
              className={`relative font-medium hidden lg:block lg:text-f12 xl:text-f16 lg:mr-6 xl:mr-8 py-[16px] group cursor-pointer
              ${((lastScrollTop >= 5 || isCurrentDetail) && !(isActive && isMobile)) || isSearchOpen ? "text-themeBlack fill-themeBlack" : "text-white fill-white"}`}
              
            >
              <Link className=""
                href="/user"
                onClick={() => setIsActive(false)}
              >
                {userInfo?.name}{currentLocale === "ko" && "님"}
              </Link>
              <ul
                className={`transform lg:hidden group-hover:lg:block lg:opacity-0 lg:min-w-[120px] group-hover:lg:opacity-100 group-hover:lg:bg-opacity-100 transition-all ease-out duration-300  border-t-white border-opacity-20 
                lg:absolute lg:top-full lg:left-[-12px] overflow-hidden lg:bg-white lg:rounded-[4px] lg:p-[12px] lg:border lg:border-[#E6E2E1] lg:border-t-[#E6E2E1] lg:border-opacity-100 lg:max-h-[500px]
              `}
              >
                <li className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700 cursor-pointer`}>
                  <Link
                    className={`text-left text-themeWhite lg:text-themeBlack ${(window?.location?.hostname === 'onegrove.kr' || window?.location?.hostname === 'www.onegrove.kr') ? "hidden" : ""}`}
                    href="/user"
                    onClick={() => setIsActive(false)}
                  >
                    {dict("header.menu.profile")}
                  </Link>
                </li>
                <li
                  className={`text-left text-[16px] font-medium p-[10px] hover:lg:bg-[#E6E2E180] bg-opacity-50 transition-[display] delay-700 cursor-pointer`}
                >
                  <button
                    className={`text-left text-themeWhite lg:text-themeBlack lg:text-f12 xl:text-f16 cursor-pointer`}
                    onClick={() => headerLogout()}
                  >
                    {dict("header.menu.logout")}
                  </button>
                </li>
              </ul>
            </li>
          )}

          <li className="hidden lg:flex lg:gap-3 xl:gap-4 ">
            {/*<Link*/}
            {/*  href="/leasing"*/}
            {/*  className={` round-button ${((lastScrollTop >= 5 || isCurrentDetail) && !(isActive && isMobile)) || isSearchOpen ? "border-[#3C3A34] text-[#3C3A34]" : "border-white text-white"}*/}
            {/*  `}*/}
            {/*>*/}
            {/*  {dict("header.menu.leasing")}*/}
            {/*</Link>*/}
            <Link
              href="/work/guestservices"
              className={`round-button ${((lastScrollTop >= 5 || isCurrentDetail) && !(isActive && isMobile)) || isSearchOpen ? "border-[#3C3A34] text-[#3C3A34]" : "border-white text-white"}
              `}
            >
              {dict("header.menu.amenity")}
            </Link>
          </li>
          <li
            className={`relative font-medium text-f16 xl:text-f18 xl:ml-5 ml-5 ${((lastScrollTop >= 5 || isCurrentDetail) && !(isActive && isMobile)) || isSearchOpen ? "text-themeBlack fill-themeBlack" : "text-white fill-white"}`}
            id="switcherselect"
          >
            <LanguageSwitcher />
          </li>
          <li className="flex gap-[16px] lg:gap-3 xl:gap-4 items-center">
            <Link href="/about" onClick={() => setIsActive(false)}>
              <Image
                src={
                  ((lastScrollTop >= 5 || isCurrentDetail) &&
                    !(isActive && isMobile)) ||
                  isSearchOpen
                    ? "/images/icon/icon_place_black2.svg"
                    : "/images/icon/icon_place_white2.svg"
                }
                width={24}
                height={24}
                alt={"icon place"}
                //style={{ width: "auto" }}
                className={`w-5 lg:w-[22px] xl:w-[24px] duration-0 delay-0`}
              />
            </Link>

            {isSearchOpen ? (
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                }}
              >
                <Image
                  src="/images/icon/icon_search_close.svg"
                  width={24}
                  height={24}
                  alt={"icon search"}
                  className={`w-5 lg:w-[22px] xl:w-[24px] h-auto duration-0 delay-0`}
                />
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsSearchOpen(true);
                  setIsActive(false);
                }}
              >
                <Image
                  src={
                    ((lastScrollTop >= 5 || isCurrentDetail) &&
                      !(isActive && isMobile)) ||
                    isSearchOpen
                      ? "/images/icon/icon_search_black.svg"
                      : "/images/icon/icon_search.svg"
                  }
                  width={24}
                  height={24}
                  alt={"icon search"}
                  className={`w-5 lg:w-[22px] xl:w-[24px] h-auto duration-0 delay-0`}
                />
              </button>
            )}

            <button className="block lg:hidden">
              <Image
                src={
                  lastScrollTop >= 5 ||
                  (isActive && isMobile) ||
                  isSearchOpen ||
                  isCurrentDetail
                    ? "/images/icon/icon_menu_black.svg"
                    : "/images/icon/icon_menu.svg"
                }
                width={24}
                height={24}
                alt={"icon place"}
                className={`${isActive ? "hidden" : "block"} w-5 lg:w-[22px] xl:w-[24px] h-auto duration-0 delay-0`}
                onClick={() => {
                  setIsActive(true);
                  setIsSearchOpen(false);
                }}
              />
              <Image
                src={"/images/icon/icon_menu_close2.svg"}
                width={24}
                height={24}
                alt={"icon place"}
                className={`${isActive ? "block" : "hidden"} w-5 lg:w-[22px] xl:w-[24px] h-auto duration-0 delay-0`}
                onClick={() => setIsActive(false)}
              />
            </button>
          </li>
        </ul>

        <div
          className={`items-center lg:hidden bg-themeBlack p-[20px] flex gap-[20px] justfy-between fixed bottom-0 w-full z-50 ${isActive && isMobile ? "left-0" : "left-[-100%]"}`}
        >
          {/* <Link
            href="/leasing"
            className="round-button"
          >
            {dict("header.menu.leasing")}
          </Link> */}
          <Link href="/work/guestservices" className="round-button">
            {dict("header.menu.amenity")}
          </Link>
        </div>
      </nav>

      <div
        className={`searchbox mx-[20px] lg:mx-auto py-[140px] border-b border-b-[#000] border-opacity-30 ${!isSearchOpen ? "hidden " : ""}`}
      >
        <div className="w-auto mx-auto max-w-[900px] z-40 ">
          <Input
            rootClassName="search-input"
            className="text-f18 lg:text-f24"
            placeholder={dict("search.placeholder")}
            onPressEnter={() => {
              router.push(`/search?keyword=${keyword}`);
              setKeyword("");
              setIsSearchOpen(false);
            }}
            value={keyword}
            onChange={onSearchKeyUp}
            variant="underlined"
            suffix={
              <span className="">
                <Image
                  onClick={() => {
                    // console.log("search");
                    router.push(`/search?keyword=${keyword}`);
                    setKeyword("");
                    setIsSearchOpen(false);
                  }}
                  src={searchBlack}
                  alt="search_black"
                  priority
                  className="cursor-pointer w-6 h-6 lg:w-[24px] lg:h-[24px]"
                  width={24}
                  height={24}
                />
              </span>
            }
            allowClear
          />
        </div>
      </div>
      {isSearchOpen && (
        <span className="dimmer" onClick={() => setIsSearchOpen(false)}></span>
      )}
    </header>
  );
}

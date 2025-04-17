"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";


export default function Footer() {
  const t = useTranslations();
  const [isVisual, setIsVisual] = useState(false);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const pathname = usePathname();

  const headerScrollUpDown = (e) => {
    const scrollTop = window?.scrollY;
    let tempIsVisual = false;
    // 마지막 스크롤 위치 업데이트
    if( pathname === "/" || pathname === "/en" || pathname === "/ko") {
      if( scrollTop >= window?.innerHeight / 2) {
        tempIsVisual = true;
      } else {
        tempIsVisual = false;
      }
    } else if (pathname?.includes("lifestyle/") || pathname?.includes("whatson/")) {
      tempIsVisual = true;
    } else {
      if( scrollTop >= window?.innerHeight / 2) {
        tempIsVisual = true;
      } else {
        tempIsVisual = false;
      }
    }
    
    setIsVisual(tempIsVisual);
    setLastScrollTop(scrollTop);
  };

  useEffect(() => {
    window?.addEventListener("scroll", headerScrollUpDown);
    return () => {
      window?.removeEventListener("scroll", headerScrollUpDown);
    };
  }, [isVisual, pathname]);

  const onScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <footer className="relative xl:mt-0 px-[20px] xl:px-[106px] py-[40px] xl:pt-[94px] xl:pb-[80px] bg-[#E6E2E1]">
      <div className={`${lastScrollTop < 5 && 'hidden'} fixed right-[20px] bottom-[50%] xl:right-[40px] translate-y-[-1/2] z-40`}>
        <button
          onClick={() => onScrollTop()}
        >
          <svg width="42" height="30" viewBox="0 0 42 30" fill="none" xmlns="http://www.w3.org/2000/svg"
            className="w-[18px] xl:w-[44px] h-auto"
          >
            <path d="M19.369 1.29824C20.1662 0.174903 21.8338 0.174906 22.631 1.29825L40.7592 26.8425C41.6991 28.1669 40.7521 30 39.1282 30H2.87182C1.24787 30 0.300947 28.1668 1.2408 26.8425L19.369 1.29824Z" fill={`${isVisual ? 'black' : 'white'}`}
            />
          </svg>
          {/* <Image
            src="/images/icon/icon_buttontop.svg"
            width={44}
            height={31}
            alt={"topbutton"}
            className="w-[18px] xl:w-[44px] h-auto"
          /> */}
        </button>
      </div>
      <div className="flex flex-col gap-[20px] xl:gap-[18px]">
        <div className="flex justify-between gap-[12px] xl:gap-[20px] flex-col xl:flex-row">
          <div>
            <h3>
              <Link href="/">
                <Image
                  src="/images/logo_footer.svg"
                  width={180}
                  height={22}
                  alt={"logo"}
                  className="w-[140px] xl:w-[180px] h-auto"
                />
              </Link>
            </h3>
          </div>

          <ul className="flex gap-0 xl:gap-[62px] flex-col xl:flex-row">
            <li>
              <p className="font-medium text-[#3D3935] text-[12px] xl:text-[16px] leading-[1.375] xl:mt-[4px]">
                {t("footer.contact.address.detail")}
              </p>
            </li>
            {/* <li>
              <p className="font-medium text-[#3D3935] text-[16px] leading-[22px] mt-[4px]">
                {t("footer.contact.tel.detail")}
              </p>
            </li> */}
          </ul>

          {/* <ul className="flex gap-[40px]">
            <li>
              <Link className="font-semibold text-[24px] text-[#333] leading-[34px]" href="/about">{t("footer.menu.whatson.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.whatson.event")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.whatson.stories")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.whatson.neighborhood")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.whatson.press")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-[24px] text-[#333] leading-[34px]" href="/about">{t("footer.menu.lifestyle.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.all")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.shop")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.eat")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.wellness")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.lifestyle.culture")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-[24px] text-[#333] leading-[34px]" href="/about">{t("footer.menu.work.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.work.lifein")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.work.guest")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.work.leasing")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-[24px] text-[#333] leading-[34px]" href="/about">{t("footer.menu.about.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.about.faq")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.about.gettinghere")}</Link></li>
                <li><Link className="text-[16px] text-[#666] leading-[22px]" href="/about">{t("footer.menu.about.contact")}</Link></li>
              </ul>
            </li>
          </ul> */}
        </div>

        <ul className="flex justify-between gap-[20px] xl:gap-[30px] items-start xl:items-center border-t border-t-[#716B65] pt-[20px] xl:pt-[25px] pb-[16px] flex-col xl:flex-row">
          <li>
            <ul className="flex gap-[24px]">
              <li>
                <span
                  className="font-medium text-[#3D3935] text-[14px] xl:text-[18px]"
                  href="/"
                >
                  {t("footer.etcmenu.sitemap")}
                </span>
              </li>
              <li>
                <span
                  className="font-medium text-[#3D3935] text-[14px] xl:text-[18px]"
                  href="/about"
                >
                  {t("footer.etcmenu.floor")}
                </span>
              </li>
              <li>
                <Link
                  className="font-medium text-[#3D3935] text-[14px] xl:text-[18px]"
                  href="/about"
                >
                  {t("footer.etcmenu.map")}
                </Link>
              </li>
              <li>
                <span
                  className="font-medium text-[#3D3935] text-[14px] xl:text-[18px]"
                  href="/"
                >
                  {t("footer.etcmenu.service")}
                </span>
              </li>
            </ul>
          </li>
          <li>
            <ul className="flex gap-[20px]">
              <li>
                <Link href="https://www.instagram.com/onegrove_official/" target="_blank">
                  <Image
                    src="/images/icon/icon_footer_instagram.svg"
                    width={40}
                    height={40}
                    alt={"instagram"}
                    className="w-[24px] xl:w-[40px] h-auto"
                  />
                </Link>
              </li>
              {/* <li><Link href="/about"><Image src="/images/icon/icon_footer_facebook.svg" width={40} height={40} alt={'facebook'} /></Link></li> */}
              <li>
                <Link href="https://www.youtube.com/@onegrove_seoul" target="_blank">
                  <Image
                    src="/images/icon/icon_footer_youtube.svg"
                    width={40}
                    height={40}
                    alt={"youtube"}
                    className="w-[24px] xl:w-[40px] h-auto"
                  />
                </Link>
              </li>
              {/* <li><Link href="/about"><Image src="/images/icon/icon_footer_snsx.svg" width={40} height={40} alt={'x'} /></Link></li> */}
            </ul>
          </li>
        </ul>
        <div className="flex justify-between gap-[12px] xl:gap-0 items-start xl:items-center text-[#3D3935] flex-col xl:flex-row">
          <ul className="flex gap-[8px] xl:gap-[40px] flex-row">
            <li>
              <span
                className="text-[#3D3935] font-medium text-[12px] xl:text-[16px] opacity-50"
              >
                {t("footer.utilmenu.terms")}
              </span>
            </li>
            <li className="relative pl-[9px] xl:pl-[41px] xl:before:content-[''] before:block before:absolute before:left-0 before:top-[9px] xl:before:top-[7px] before:w-[1px] before:h-[10px] before:bg-[#3D3935] before:opacity-50">
              <span
                className="text-[#3D3935] font-medium text-[12px] xl:text-[16px] opacity-50"
              >
                {t("footer.utilmenu.privacy")}
              </span>
            </li>
            {/* <li className="relative xl:pl-[41px] xl:before:content-[''] xl:before:block xl:before:absolute xl:before:left-0 xl:before:top-[7px] xl:before:w-[1px] xl:before:h-[10px] xl:before:bg-[#3D3935]">
              <Link
                className="text-[#666] font-medium text-[16px]"
                href="/"
              >
                {t("footer.utilmenu.videoterms")}
              </Link>
            </li> */}
          </ul>
          <p className="text-[#3D3935] text-[10px] xl:text-[14px] opacity-50">
            {t("footer.utilmenu.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}

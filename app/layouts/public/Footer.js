"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Modal } from "antd";
import LifestyleMap from "@/app/components/lifestyle-map";

export default function Footer() {
  const dict = useTranslations();
  const [isVisual, setIsVisual] = useState(40);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();
  const currentLocale = useLocale();

  //modal
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const headerScrollUpDown = (e) => {
    const scrollTop = window?.scrollY;
    let tempIsVisual = false;

    const footerEle = document.getElementById("footer");

    if (pathname.includes("whatson/details/")) {
      if (window.innerWidth < 960) {
        if (footerEle?.getBoundingClientRect().top - 192 < window.innerHeight) {
          tempIsVisual =
            window.innerHeight - footerEle?.getBoundingClientRect().top + 192;
        } else {
          tempIsVisual = 20;
        }
      } else {
        if (footerEle?.getBoundingClientRect().top - 340 < window.innerHeight) {
          tempIsVisual =
            window.innerHeight - footerEle?.getBoundingClientRect().top + 340;
        } else {
          tempIsVisual = 40;
        }
      }
    } else if (pathname.includes("whatson/")) {
      if (window.innerWidth < 960) {
        if (footerEle?.getBoundingClientRect().top - 430 < window.innerHeight) {
          tempIsVisual =
            window.innerHeight - footerEle?.getBoundingClientRect().top + 430;
        } else {
          tempIsVisual = 20;
        }
      } else {
        if (footerEle?.getBoundingClientRect().top - 420 < window.innerHeight) {
          tempIsVisual =
            window.innerHeight - footerEle?.getBoundingClientRect().top + 420;
        } else {
          tempIsVisual = 40;
        }
      }
    } else {
      if (window.innerWidth < 960) {
        if (footerEle?.getBoundingClientRect().top - 152 < window.innerHeight) {
          tempIsVisual =
            window.innerHeight - footerEle?.getBoundingClientRect().top + 152;
        } else {
          tempIsVisual = 20;
        }
      } else {
        if (footerEle?.getBoundingClientRect().top - 180 < window.innerHeight) {
          tempIsVisual =
            window.innerHeight - footerEle?.getBoundingClientRect().top + 180;
        } else {
          tempIsVisual = 40;
        }
      }
    }

    // console.log(tempIsVisual, footerEle?.getBoundingClientRect().top - 420 , window.innerHeight)

    // console.log(tempIsVisual, footerEle?.getBoundingClientRect().top - window.innerHeight)

    // 마지막 스크롤 위치 업데이트
    // if( pathname === "/" || pathname === "/en" || pathname === "/ko") {

    // } else if (pathname?.includes("lifestyle/") || pathname?.includes("whatson/")) {
    //   tempIsVisual = true;
    // } else {
    //   if( scrollTop >= window?.innerHeight / 2) {
    //     tempIsVisual = true;
    //   } else {
    //     tempIsVisual = false;
    //   }
    // }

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
    <footer
      className="relative lg:mt-0 px-[20px] lg:px-[40px] py-[40px] lg:pt-[60px] lg:pb-[60px] bg-themeWhite"
      id={"footer"}
    >
      <div
        className={`${lastScrollTop < 5 && "hidden"} fixed right-[20px] lg:right-[40px] leading-0 z-40`}
        style={{
          bottom: `${isVisual}px`,
        }}
      >
        <button onClick={() => onScrollTop()}>
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[28px] lg:w-[40px] h-auto"
          >
            <rect width="40" height="40" rx="3.2" fill="#3C3A34" />
            <path d="M12 24L20 16L28 24" stroke="#E6E2E1" strokeWidth="2.4" />
          </svg>
        </button>
      </div>
      <div className="flex flex-col gap-[20px] lg:gap-[18px]">
        <div className="flex justify-between gap-[12px] lg:gap-[20px] flex-col lg:flex-row">
          <div>
            <h3>
              <Link href="/">
                <Image
                  src="/images/logo_footer.svg"
                  width={180}
                  height={23}
                  alt={"logo"}
                  className="w-[140px] lg:w-[180px] h-auto"
                />
              </Link>
            </h3>
          </div>

          <ul className="flex gap-0 lg:gap-[62px] flex-col xl:flex-row">
            <li>
              <p className="font-medium text-[#3D3935] text-f12 xl:text-f16 leading-[1.375] xl:mt-[4px]">
                {dict("footer.contact.address.detail")}
              </p>
            </li>
            {/* <li>
              <p className="font-medium text-[#3D3935] text-f16 leading-[22px] mt-[4px]">
                {dict("footer.contact.tel.detail")}
              </p>
            </li> */}
          </ul>

          {/* <ul className="flex gap-[40px]">
            <li>
              <Link className="font-semibold text-f24 text-[#333] leading-[34px]" href="/about">{dict("footer.menu.whatson.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.whatson.event")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.whatson.stories")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.whatson.neighborhood")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.whatson.press")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-f24 text-[#333] leading-[34px]" href="/about">{dict("footer.menu.lifestyle.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.lifestyle.all")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.lifestyle.shop")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.lifestyle.eat")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.lifestyle.wellness")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.lifestyle.culture")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-f24 text-[#333] leading-[34px]" href="/about">{dict("footer.menu.work.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.work.lifein")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.work.guest")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.work.leasing")}</Link></li>
              </ul>
            </li>
            <li>
              <Link className="font-semibold text-f24 text-[#333] leading-[34px]" href="/about">{dict("footer.menu.about.title")}</Link>
              <ul className="flex flex-col min-w-[200px] gap-[16px] mt-[24px]">
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.about.faq")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.about.gettinghere")}</Link></li>
                <li><Link className="text-f16 text-[#666] leading-[22px]" href="/about">{dict("footer.menu.about.contact")}</Link></li>
              </ul>
            </li>
          </ul> */}
        </div>

        <ul className="flex justify-between gap-[20px] xl:gap-[30px] items-start xl:items-center border-t border-t-[#D2CDC7] pt-[20px] xl:pt-[25px] flex-col xl:flex-row">
          <li className="flex flex-col gap-[12px] xl:gap-[28px]">
            <ul className="flex xm:gap-[20px] xl:gap-[32px] gap-[10px]">
              <li>
                <Link
                  className={`font-medium text-[#3D3935] text-f14 xl:text-f16  ${currentLocale !== "en" ? ` xm:whitespace-normal whitespace-nowrap` : ""}`}
                  href="/utils/sitemap"
                >
                  {dict("footer.etcmenu.sitemap")}
                </Link>
              </li>
              <li>
                <span
                  className={`font-medium text-[#3D3935] text-f14 xl:text-f16 cursor-pointer ${currentLocale !== "en" ? ` xm:whitespace-normal whitespace-nowrap` : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    showModal();
                  }}
                >
                  {dict("footer.etcmenu.floor")}
                </span>
              </li>
              <li>
                <Link
                  className={`font-medium text-[#3D3935] text-f14 xl:text-f16  ${currentLocale !== "en" ? ` xm:whitespace-normal whitespace-nowrap` : ""}`}
                  href="/about"
                >
                  {dict("footer.etcmenu.map")}
                </Link>
              </li>
              <li>
                <span
                  className={`font-medium text-[#3D3935] text-f14 xl:text-f16  ${currentLocale !== "en" ? ` xm:whitespace-normal whitespace-nowrap` : ""}`}
                  href="/"
                >
                  {dict("footer.etcmenu.service")}
                </span>
              </li>
            </ul>

            <ul className="flex gap-[8px] xl:gap-[40px] flex-row">
              <li>
                <Link
                  className="text-[#3D3935] font-medium text-f12 xl:text-f14 opacity-50"
                  href="/utils/terms"
                >
                  {dict("footer.utilmenu.terms")}
                </Link>
              </li>
              <li className="relative pl-[18px] xl:pl-0">
                <Link
                  className="text-[#3D3935] font-medium text-f12 xl:text-f14 opacity-50"
                  href="/utils/privacy"
                >
                  {dict("footer.utilmenu.privacy")}
                </Link>
              </li>
              {/* <li className="relative xl:pl-[41px] xl:before:content-[''] xl:before:block xl:before:absolute xl:before:left-0 xl:before:top-[7px] xl:before:w-[1px] xl:before:h-[10px] xl:before:bg-[#3D3935]">
                <Link
                  className="text-[#666] font-medium text-f16"
                  href="/"
                >
                  {dict("footer.utilmenu.videoterms")}
                </Link>
              </li> */}
            </ul>
          </li>
          <li className="flex flex-col gap-[20px] xl:gap-[20px] xl:items-end">
            <ul className="flex gap-[20px]">
              <li>
                <Link
                  href="https://www.instagram.com/onegrove_official/"
                  target="_blank"
                >
                  <Image
                    src="/images/icon/icon_footer_instagram.svg"
                    width={48}
                    height={48}
                    alt={"instagram"}
                    className="w-[24px] xl:w-[48px] h-auto"
                  />
                </Link>
              </li>
              {/* <li><Link href="/about"><Image src="/images/icon/icon_footer_facebook.svg" width={40} height={40} alt={'facebook'} /></Link></li> */}
              <li>
                <Link
                  href="https://www.youtube.com/@onegrove_seoul"
                  target="_blank"
                >
                  <Image
                    src="/images/icon/icon_footer_youtube.svg"
                    width={48}
                    height={48}
                    alt={"youtube"}
                    className="w-[24px] xl:w-[48px] h-auto"
                  />
                </Link>
              </li>
              {/* <li><Link href="/about"><Image src="/images/icon/icon_footer_snsx.svg" width={40} height={40} alt={'x'} /></Link></li> */}
            </ul>

            <p className="text-[#3D3935] text-f10 xl:text-f12 opacity-50">
              {dict("footer.utilmenu.copyright")}
            </p>
          </li>
        </ul>
        <div className="flex justify-between gap-[12px] xl:gap-0 items-start xl:items-center text-[#3D3935] flex-col xl:flex-row mt-[-8px] xl:mt-0"></div>
      </div>


      <Modal
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        width={{
          xs: "90%",
          sm: "90%",
          md: "90%",
          lg: "90%",
          xl: "90%",
          xxl: "90%",
        }}
        footer=""
      >
        <LifestyleMap key={isModalOpen ? 'modal-open' : 'modal-closed'} />
      </Modal>
    </footer>
  );
}

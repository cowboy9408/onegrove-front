"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import ListCol3 from "@/app/components/common/ListCol3/page";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "./style.scss";

export default function WhatsonPage({ params }) {
  const pathname = usePathname();
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const dict = useTranslations();

  const whatsonData = {
    flag: [
      { name: "All", active: true },
      { name: "Shop" },
      { name: "Eat & Drink" },
      { name: "Wellness" },
      { name: "Culture" },
      { name: "Kids" },
      { name: "Green" },
      { name: "Family" },
      { name: "Picnic" },
    ],
    img: {
      src: "/images/whatson/kv.png",
      alt: dict("whatsOnSubMain.title"),
      title: dict("whatsOnSubMain.title"),
      subtitle: <>{dict("whatsOnSubMain.subtitle")}</>,
      MoSubtitle: <>{dict("whatsOnSubMain.MoSubtitle")}</>,
    },

    swiperData: [
      {
        id: "city",
        subTitle: <>{dict("whatsOnSubMain.swiperData.1.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.1.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.1.description")}</>,
        img: "/images/whatson/swiper-img-01.png",
        url: "/whatson/details/3",
      },
      {
        id: "magoc",
        subTitle: <>{dict("whatsOnSubMain.swiperData.2.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.2.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.2.description")}</>,
        img: "/images/whatson/swiper-img-02.png",
        url: "/whatson/details/2",
      },
    ],

    whatsonlist: {
      listTitle: dict("whatsOnSubMain.whatsonlist.listTitle"),
      listSubTitle: <>{dict("whatsOnSubMain.whatsonlist.listSubTitle")}</>,
      list: [
        {
          id: 1,
          title: <>{dict("whatsOnSubMain.details.event.1.title")}</>,
          date: <>{dict("whatsOnSubMain.details.event.1.date")}</>,
          img: "/images/whatson/list1.png",
        },
        {
          id: 2,
          title: <>{dict("whatsOnSubMain.details.event.2.title")}</>,
          date: <>{dict("whatsOnSubMain.details.event.2.date")}</>,
          img: "/images/whatson/list2.png",
        },
        {
          id: 3,
          title: <>{dict("whatsOnSubMain.details.event.3.title")}</>,
          date: <>{dict("whatsOnSubMain.details.event.3.date")}</>,
          img: "/images/whatson/list3.png",
        },
        {
          id: 4,
          title: <>{dict("whatsOnSubMain.details.event.4.title")}</>,
          date: <>{dict("whatsOnSubMain.details.event.4.date")}</>,
          img: "/images/whatson/list4.png",
        },
        {
          id: 5,
          title: <>{dict("whatsOnSubMain.details.event.5.title")}</>,
          date: <>{dict("whatsOnSubMain.details.event.5.date")}</>,
          img: "/images/whatson/list5.png",
        },
        {
          id: 6,
          title: <>{dict("whatsOnSubMain.details.event.6.title")}</>,
          date: <>{dict("whatsOnSubMain.details.event.6.date")}</>,
          img: "/images/whatson/list6.png",
        },
        {
          id: 7,
          title: <>{dict("whatsOnSubMain.details.event.7.title")}</>,
          date: <>{dict("whatsOnSubMain.details.event.7.date")}</>,
          img: "/images/whatson/list7.png",
        },
        {
          id: 8,
          title: <>{dict("whatsOnSubMain.details.event.8.title")}</>,
          date: <>{dict("whatsOnSubMain.details.event.8.date")}</>,
          img: "/images/whatson/list8.png",
        },
      ],
    },

    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("whatsOnSubMain.lineBanner.title"),
      title: dict("whatsOnSubMain.lineBanner.title"),
      desc: dict("whatsOnSubMain.lineBanner.desc"),
      url: "/about",
    },
  };

  SwiperCore.use([Navigation, Scrollbar, Autoplay]);

  useEffect(() => {
    if (pathname) {
      const desiredPath = pathname.match(/\/[^/]+$/);
      if (desiredPath) {
        setBasePath(desiredPath[0]);
      } else {
        setBasePath(pathname);
      }
      setIsReady(true);
    }
  }, [pathname]);

  return (
    <div className="mx-auto whatson-inside">
      <KeyVisual data={whatsonData} />
      <div className="bg-white">
        {/*추후 스와이퍼 영역*/}
        <div className="w-full pt-[60px] mx-auto px-5 box-border xl:max-w-[1200px] xl:px-10 xl:pt-[160px] verflow-hidden ">
          <Swiper
            slidesPerView={1}
            navigation={true} // prev, next button
            spaceBetween={8}
            speed={600}
          >
            {whatsonData?.swiperData?.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="w-full flex justify-center flex-wrap gap-y-8 pb-[44px] xl:items-center xl:gap-x-[50px] xl:gap-y-0">
                  <div className="flex-auto aspect-[727/502] overflow-hidden xl:flex-[0_1_65.125%]">
                    <Image
                      src={slide?.img}
                      alt={"swiperImg"}
                      width={727}
                      height={502}
                      className="object-cover w-full h-full "
                    />
                  </div>
                  <div className="flex-auto xl:pr-[36px] box-border xl:flex-1">
                    <p className="text-[12px] text-themeGrey xl:text-body5 break-word font-medium">
                      {slide?.subTitle}
                    </p>
                    <h3 className="mt-[2px] text-body3 text-themeBlack break-word break-keep font-bold xl:mt-1 xl:text-[28px] whitespace-pre-line">
                      {slide?.title}
                    </h3>
                    <p className="mt-4 text-[14px] leading-[150%] text-themeGrey xl:mt-6 xl:text-body3 break-keep break-words font-medium xl:line-clamp-[7]">
                      {slide?.description}
                    </p>
                    <Link
                      href={slide?.url}
                      className="block mt-6 button-basic bg-themeWhite xl:mt-8"
                    >
                      <span className="txt text-themeBlack ">Read More</span>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full mt-[60px] px-5 mx-auto xl:max-w-[1760px] xl:mt-[120px] box-border overflow-hidden">
          <h3 className="text-[20px] xl:text-title3 font-chap font-normal text-center text-themeBlack">
            {whatsonData?.whatsonlist?.listTitle}
          </h3>
          <p className="mt-1 text-center text-themeGray82 xl:text-[22px] font-medium">
            {whatsonData?.whatsonlist?.listSubTitle}
          </p>

          <div
            className="flex items-center justify-start sm:justify-center gap-2.5 w-[calc(100%+40px)] -mx-5 px-5 mt-[18px] overflow-x-auto xl:gap-4 xl:mt-[32px] scrollbar-none xl:px-5 "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {whatsonData?.flag?.map((item, index) => (
              <div
                className={`w-fit flex items-center justify-center ${item?.active ? "bg-themeBlack  text-white border-none font-bold " : ""}  h-[30px] p-[6px_12px] border rounded border-themeBlack box-border  text-[12px] text-themeBlack xl:h-[37px] xl:p-[8px_16px] xl:text-[14px]`}
                key={index}
              >
                <p
                  className={`whitespace-nowrap ${item?.active ? "font-bold text-white" : ""}`}
                >
                  {item.name}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-[40px] mx-auto xl:mt-[56px] overflow-hidden xl:max-w-[1280px] xl:px-10 box-border">
            <ListCol3 data={whatsonData?.whatsonlist?.list} path={basePath} />
          </div>
        </div>

        <div className="mt-[60px] xl:mt-[120px]">
          <LineBanner
            data={whatsonData?.lineBanner}
            large={whatsonData?.lineBanner?.large}
          />
        </div>
      </div>
    </div>
  );
}

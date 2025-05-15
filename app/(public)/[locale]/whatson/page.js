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
  const [eventList, setEventList] = useState([]);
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
        subTitle: <>{dict("whatsOnSubMain.swiperData.3.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.3.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.3.description")}</>,
        img: "/images/whatson/swiper-img-city.png",
        url: "/whatson/details/3",
      },
      {
        id: "magoc",
        subTitle: <>{dict("whatsOnSubMain.swiperData.2.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.2.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.2.description")}</>,
        img: "/images/whatson/swiper-img-magoc.png",
        url: "/whatson/details/2",
      },
      {
        id: "vips",
        subTitle: <>{dict("whatsOnSubMain.swiperData.4.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.4.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.4.description")}</>,
        img: "/images/whatson/swiper-img-vips.png",
        url: "/whatson/details/4",
      },
      {
        id: "kyobo",
        subTitle: <>{dict("whatsOnSubMain.swiperData.1.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.1.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.1.description")}</>,
        img: "/images/whatson/swiper-img-kyobo.png",
        url: "/whatson/details/1",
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
          close: true,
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
          close: true,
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
          close: true,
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

  const allEvents = [];
  const closedCheck = [1, 3, 8];
  const hideContent = [9, 10, 11]; // todo 15일 이후로 삭제 예정
  for (let i = 1; i <= 11; i++) {
    allEvents.push({
      id: i,
      title: <>{dict(`whatsOnSubMain.details.event.${i}.title`)}</>,
      date: <>{dict(`whatsOnSubMain.details.event.${i}.date`)}</>,
      img: `/images/whatson/list${i}.png`,
      close: closedCheck?.includes(i),
    });
  }

  useEffect(() => {
    const bList = [
      ...allEvents.filter((item) => !item.close),
      ...allEvents.filter((item) => item.close),
    ].filter((item) => !hideContent.includes(item.id));

    setEventList(bList);
  }, []);

  return (
    <div className="mx-auto whatson-inside">
      <KeyVisual data={whatsonData} />
      <div className="bg-white">
        {/*추후 스와이퍼 영역*/}
        <div className="w-full pt-[60px] mx-auto px-5 box-border lg:max-w-[1200px] lg:px-10 lg:pt-[160px] verflow-hidden ">
          <Swiper
            slidesPerView={1}
            navigation={true} // prev, next button
            spaceBetween={8}
            speed={600}
            autoHeight={true}
          >
            {whatsonData?.swiperData?.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="w-full flex justify-center flex-wrap gap-y-8 lg:items-center lg:gap-x-[50px] lg:gap-y-0">
                  <div className="flex-auto aspect-[727/502] overflow-hidden lg:flex-[0_1_65.125%]">
                    <Image
                      src={slide?.img}
                      alt={"swiperImg"}
                      width={727}
                      height={502}
                      className="object-cover w-full h-full "
                    />
                  </div>
                  <div className="flex-auto lg:pr-[40px] box-border lg:flex-1">
                    <p className="text-f12 text-themeGrey lg:text-f16 break-word font-medium">
                      {slide?.subTitle}
                    </p>
                    <h3 className="mt-[2px] text-f22 text-themeBlack break-word break-keep font-bold lg:mt-1 lg:text-f26 whitespace-pre-line">
                      {slide?.title}
                    </h3>
                    <p className="mt-4 text-f14 leading-[150%] text-themeBlack font-normal lg:mt-6 lg:text-f16 break-keep break-words line-clamp-[5] lg:line-clamp-[7]">
                      {slide?.description}
                    </p>
                    <Link
                      href={slide?.url}
                      className="block mt-6 button-basic bg-themeWhite lg:mt-12"
                    >
                      <span className="txt text-themeBlack ">Read More</span>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full mt-[60px] px-5 mx-auto lg:max-w-[1760px] lg:mt-[120px] box-border overflow-hidden">
          <h3 className="text-f20 lg:text-f32 font-chap font-normal text-center text-themeBlack">
            {whatsonData?.whatsonlist?.listTitle}
          </h3>
          <p className="mt-1 text-center text-themeBlack lg:text-f18 font-medium">
            {whatsonData?.whatsonlist?.listSubTitle}
          </p>

          <div
            className="flex items-center justify-start sm:justify-center gap-2.5 w-[calc(100%+40px)] -mx-5 px-5 mt-[18px] overflow-x-auto lg:gap-4 lg:mt-5 scrollbar-none lg:px-5 "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {whatsonData?.flag?.map((item, index) => (
              <div
                className={`w-fit flex items-center justify-center ${item?.active ? "bg-themeBlack  text-white border-none font-bold " : ""}  h-[30px] p-[6px_12px] border rounded border-themeBlack box-border  text-f12 text-themeBlack lg:h-[37px] lg:p-[8px_16px] lg:text-f14`}
                key={index}
              >
                <p
                  className={`whitespace-nowrap ${item?.active ? "font-bold text-white" : "font-medium"}`}
                >
                  {item.name}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-[40px] mx-auto lg:mt-[56px] overflow-hidden lg:max-w-[1280px] lg:px-10 box-border">
            <ListCol3 data={eventList} path={basePath} />
          </div>
        </div>

        <div className="mt-[60px] lg:mt-[120px]">
          <LineBanner
            data={whatsonData?.lineBanner}
            large={whatsonData?.lineBanner?.large}
          />
        </div>
      </div>
    </div>
  );
}

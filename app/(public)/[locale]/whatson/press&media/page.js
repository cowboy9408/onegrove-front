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

export default function pressMedia() {
  const pathname = usePathname();
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [eventList, setEventList] = useState([]);
  const dict = useTranslations();

  const whatsonData = {
    mainImg: {
      title: dict("whatsOnSubMain.title"),
      subtitle: <>{dict("whatsOnSubMain.subtitle")}</>,
      MoSubtitle: <>{dict("whatsOnSubMain.MoSubtitle")}</>,
      src: "/images/whatson/kv.png",
      alt: dict("whatsOnSubMain.title"),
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
  //const hideContent = [9, 10, 11]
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
    ];
    /* .filter((item) => !hideContent.includes(item.id));*/
    setEventList(bList);
  }, []);

  return (
    <div className="mx-auto whatson-inside">
      <KeyVisual data={whatsonData} />
      <div className="bg-white">
        {/*추후 스와이퍼 영역*/}

        <div className="w-full mt-[60px] px-5 mx-auto lg:max-w-[1760px] lg:mt-[120px] box-border overflow-hidden">
          <h3 className="text-f20 lg:text-f32 font-chap font-normal text-center text-themeBlack">
            {dict(`bottomList.listData.listTitle`)}
          </h3>
          <p className="mt-1 text-center text-themeBlack lg:text-f18 font-medium">
            {dict(`bottomList.listData.listSubTitle`)}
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

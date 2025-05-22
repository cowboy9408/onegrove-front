"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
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
import BoardList from "@/app/components/whatson/pm/BoardList";

export default function PressMedia() {
  const pathname = usePathname();
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [eventList, setEventList] = useState([]);
  const dict = useTranslations();

  const pressMediaData = {
    mainImg: {
      title: dict("whatsOnSubMain.pressMedia.title"),
      subtitle: <>{dict("whatsOnSubMain.pressMedia.subTitle")}</>,
      src: "/images/whatson/kv.png",
      alt: dict("whatsOnSubMain.title"),
    },
  };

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
      <KeyVisual data={pressMediaData} />
      <BoardList />
      <div className="bg-white">
        <div className="mt-[60px] lg:mt-[120px]">
          <LineBanner
            data={pressMediaData?.lineBanner}
            large={pressMediaData?.lineBanner?.large}
          />
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import BoardList from "@/app/components/whatson/pm/BoardList";
import ListCol3 from "@/app/components/common/ListCol3/page";
import { Link } from "@/i18n/routing";

import { useTranslations } from "next-intl";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import BottomList from "@/app/components/common/BottomList/bottomList";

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
    list: [
      {
        id: "1",
        label: "Media",
        title:
          "원그로브몰, 본격 “봄꽃 축제” 진행원그로브몰, 본격 “봄꽃 축제” 진행원그로브몰, 본격 “봄꽃 축제” 진행원그로브몰, 본격 “봄꽃 축제” 진행원그로브몰, 본격 “봄꽃 축제” 진행원그로브몰, 본격 “봄꽃 축제” 진행",
        date: "2025. 06. 23.",
        img: {
          src: "/images/whatson/kv.png",
          alt: "123",
        },
      },
      {
        id: "2",
        label: "Media",
        title: "원그로브몰, 본격 “봄꽃 축제” 진행",
        date: "2025. 06. 23.",
        img: {
          src: "/images/whatson/kv.png",
          alt: "123",
        },
      },
      {
        id: "3",
        label: "Media",
        title: "원그로브몰, 본격 “봄꽃 축제” 진행",
        date: "2025. 06. 23.",
        img: {
          src: "/images/whatson/kv.png",
          alt: "123",
        },
      },
      {
        id: "4",
        label: "Media",
        title: "원그로브몰, 본격 “봄꽃 축제” 진행",
        date: "2025. 06. 23.",
        img: {
          src: "/images/whatson/kv.png",
          alt: "123",
        },
      },
      {
        id: "5x",
        label: "Media",
        title: "원그로브몰, 본격 “봄꽃 축제” 진행",
        date: "2025. 06. 23.",
        img: {
          src: "/images/whatson/kv.png",
          alt: "123",
        },
      },
    ],
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("whatsOnSubMain.lineBanner.title"),
      title: dict("whatsOnSubMain.lineBanner.title"),
      desc: dict("whatsOnSubMain.lineBanner.desc"),
      url: "/about",
    },
    bottomList: {
      listTitle: <>{dict(`bottomList.listData.listTitle`)}</>,
      listSubTitle: <>{dict(`bottomList.listData.listSubTitle`)}</>,
      list: [
        {
          //디-라이프스타일
          id: 2,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list2.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.2.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.2.desc`)}</>,
          url: "/whatson/2",
        },
        {
          //교보
          id: 4,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/banner/kyobobook.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.4.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.4.desc`)}</>,
          url: "/whatson/4",
        },
        {
          // 라운지엑스
          id: 5,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list5.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.5.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.5.desc`)}</>,
          url: "/whatson/5",
        },
      ],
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

      <div className="content-wrap">
        <div className="mt-[60px] lg:mt-[120px]">
          <h3 className="text-f20 lg:text-f32 font-chap font-normal text-center text-themeBlack">
            {dict(`bottomList.listData.listTitle`)}
          </h3>
          <p className="mt-1 text-center text-themeBlack lg:text-f18 font-medium">
            {dict(`bottomList.listData.listSubTitle`)}
          </p>
          <BoardList data={pressMediaData.list} path={basePath} />
          {/*todo 추후 pagination add */}
          <BottomList
            data={pressMediaData.bottomList}
            title={dict(`whatsOnSubMain.details.insideBottomList.listTitle`)}
            subtitle={dict(
              `whatsOnSubMain.details.insideBottomList.listSubTitle`,
            )}
          />
          <div className="mt-[60px] xl:mt-[120px]">
            <LineBanner
              data={pressMediaData?.lineBanner}
              large={pressMediaData?.lineBanner?.large}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

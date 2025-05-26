"use client";

import React, { useEffect, useState } from "react";
import _axios from "@/app/lib/axios";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useLocale } from 'next-intl';
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import BoardList from "@/app/components/whatson/pm/BoardList";
import BottomList from "@/app/components/common/BottomList/bottomList";

export default function PressMedia() {
  const pathname = usePathname();
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [pressList, setPressList] = useState([]);
  const dict = useTranslations();
  const currentLocale = useLocale();

  useEffect(() => {
    // console.log("Current Locale:", currentLocale);
    const fetchList = async () => {
      try {
        const res = await _axios.get("/api/v1/press?lang=" + currentLocale);
        setPressList(res.data?.data || []);
        console.log("목록 불러오기:", res.data?.data);
      } catch (err) {
        console.error("목록 불러오기 실패:", err);
      }
    };
    fetchList();
  }, []);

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
      // setBasePath(pathname.slice(3));
      setBasePath(pathname.split("/").slice(0, 3).join("/"));
      setIsReady(true);
    }
  }, [pathname]);

  return (
    <div className="mx-auto whatson-inside">
      <KeyVisual data={pressMediaData} />

      <div className="content-wrap">
        <div className="mt-[60px] lg:mt-[120px]">
          <h3 className="text-f20 lg:text-f32 font-chap font-normal text-center text-themeBlack">
            {dict(`whatsOnSubMain.pressMedia.list.listTitle`)}
          </h3>
          <p className="mt-1 text-center text-themeBlack lg:text-f18 font-medium">
            {dict(`whatsOnSubMain.pressMedia.list.listDesc`)}
          </p>
          <BoardList data={pressList} path={basePath} />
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

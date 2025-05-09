"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import ListCol4 from "@/app/components/common/ListCol4/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useTranslations } from "next-intl";

export default function LifeStylePage() {
  const pathname = usePathname(); // usePathname 직접 사용
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const dict = useTranslations();


  const lifeStyleList = [];
  for (let i = 1; i <= 20; i++) {
    if (i === 15) continue; // 15번은 주석처리 되어 있음

    lifeStyleList.push({
      id: i,
      title: dict(`lifeStyle.lifeStyleList.list.${i}.title`),
      img: `/images/lifestyle/list-thumb-${i < 10 ? "0" + i : i}.png`,
      description: dict(`lifeStyle.lifeStyleList.list.${i}.description`),
    });
  }
  

  const lifeStyleData = {
    flag: [
      { name: "All", active: true },
      { name: "Shop" },
      { name: "Eat & Drink" },
      { name: "Wellness" },
      { name: "Culture" },
    ],
    img: {
      src: "/images/lifestyle/kv.png",
      alt: "lifestyle",
      title: "LIFESTYLE",
      subtitle: dict("lifeStyle.subtitle"),
      MoSubtitle: dict("lifeStyle.MoSubtitle"),
    },
    listTitle: "Walk, shop, eat and drink in One Grove",
    listSubTitle: dict("lifeStyle.lifeStyleList.listSubTitle"),
    list: lifeStyleList,
    bottomList: {
      list: [
        {
          //버거킹
          id: 1,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/banner/burgerking.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.1.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.1.desc`)}</>,
          url: "/whatson/1",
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
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: "lifestyle",
      title: dict("lifeStyle.lineBanner.title"),
      desc: dict("lifeStyle.lineBanner.desc"),
      url: "/about",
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

  // 데이터와 경로 준비 확인
  // if (
  //   !isReady ||
  //   !lifeStyleData ||
  //   !lifeStyleData.list ||
  //   !Array.isArray(lifeStyleData.list)
  // ) {
  //   return <div>Loading...</div>;}

  return (
    <div className="mx-auto">
      <KeyVisual data={lifeStyleData} />
      <div className="bg-white">
        <div className="w-full pt-[60px] xl:pt-[120px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
          <h3 className="text-[20px] xl:text-[32px] leading-[130%] xl:leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px]">
            {lifeStyleData.listTitle}
          </h3>
          <p className="text-themeGray82 text-center xl:text-[22px]">
            {lifeStyleData.listSubTitle}
          </p>
          <div
            className="flex overflow-x-auto items-center justify-start sm:justify-center gap-2.5 px-[20px] xl:px-0 mt-[16px] xl:gap-[16px] xl:mt-[32px] scrollbar-none "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {lifeStyleData?.flag?.map((item, index) => (
              <div
                className={`w-fit flex items-center justify-center ${item?.active ? "bg-themeBlack font-bold text-white border-none" : ""}
                h-[30px] p-[6px_12px] border rounded border-themeBlack box-border  text-[12px] text-themeBlack xl:h-[37px] xl:p-[8px_16px] xl:text-[14px]`}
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
          <div className="mt-[40px] mx-[20px] xl:mx-auto xl:mt-[56px]">
            <ListCol4 data={lifeStyleData.list} path={basePath} />
          </div>
        </div>
        <div className="mt-[78px] xl:mt-[180px]">
          <BottomList
            data={lifeStyleData.bottomList}
            title={lifeStyleData.listTitle}
          />
        </div>
        <div className="mt-[60px] xl:mt-[120px]">
          <LineBanner data={lifeStyleData.lineBanner} />
        </div>
      </div>
    </div>
  );
}

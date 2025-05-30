"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import useSWR from "swr";
import _axios from "@/app/lib/axios";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import ListCol4 from "@/app/components/common/ListCol4Api/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useTranslations, useLocale } from "next-intl";
import Nodata from "@/app/components/common/NoData/nodata";
import Pagination from "@/app/components/common/Pagenation/index";
import { useSearchParams } from "next/navigation"; // useSearchParams를 사용하여 쿼리 파라미터를 가져옴 



const fetcher = (url) => _axios.get(url).then(res => res.data || []);

export default function LifeStylePage() {
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const dict = useTranslations();
  const currentLocale = useLocale();


  const pathname = usePathname(); // usePathname 직접 사용
  const searchParams = useSearchParams();
  const pageParam = searchParams.get("page");

  const [page, setPage] = useState(Number(pageParam) || 1);
  const size = 10;


  const {
    data: lifeStyleApiList = [],
    error,
    isLoading,
  } = useSWR(
    currentLocale ? `/api/v1/brand?lang=${currentLocale}` : null,
    fetcher,
  );

  const lifeStyleList = [];
  for (let i = 1; i <= 32; i++) {
    lifeStyleList.push({
      id: i,
      title: dict(`lifeStyle.lifeStyleList.list.${i}.title`),
      img: `/images/lifestyle/list-thumb-${i < 10 ? "0" + i : i}.png`,
      description: dict(`lifeStyle.lifeStyleList.list.${i}.description`),
    });
  }

  const lifeStyleData = {
    mainImg: {
      src: "/images/lifestyle/kv.png",
      alt: "lifestyle",
      title: "LIFESTYLE",
      subtitle: dict("lifeStyle.subtitle"),
    },

    flag: [
      { name: "All", active: true },
      { name: "Shop" },
      { name: "Eat & Drink" },
      { name: "Wellness" },
      { name: "Culture" },
    ],

    listTitle: "Walk, shop, eat and drink in One Grove",
    listSubTitle: dict("lifeStyle.lifeStyleList.listSubTitle"),
    list: lifeStyleList,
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
      <div className="content-wrap">
        <div className="w-full pt-[60px] xl:pt-[150px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
          <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
            {lifeStyleData.listTitle}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
            {lifeStyleData.listSubTitle}
          </p>
          <div
            className="flex overflow-x-auto items-center justify-start sm:justify-center gap-2.5 px-[20px] xl:px-0 mt-[24px] xl:gap-[16px] xl:mt-[20px] scrollbar-none "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {lifeStyleData?.flag?.map((item, index) => (
              <div
                className={`w-fit flex items-center justify-center ${item?.active ? "bg-themeBlack font-bold text-white border-none" : ""}
                h-[30px] p-[6px_12px] border rounded border-themeBlack box-border  text-f12 text-themeBlack xl:h-[37px] xl:p-[8px_16px] xl:text-f14`}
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
          <div className="mt-[40px] mx-[20px] xl:mx-auto xl:mt-[60px]">
            {isLoading ? (
              <p className="text-center">로딩 중...</p>
            ) : lifeStyleApiList?.data?.length < 1 ? (
              <Nodata description={""} lang={currentLocale} />
            ) : (
              <>
                <ListCol4 data={lifeStyleApiList?.data} path={basePath} />
                <Pagination
                  current={page}
                  totalPages={Math.ceil(lifeStyleApiList?.pageable.totalElements / size)}
                  onChange={(page) => {
                    setPage(page);
                    // 페이지 변경 시 URL 업데이트
                    const newParams = new URLSearchParams(searchParams);
                    newParams.set("page", page);
                    window.history.replaceState(
                      null,
                      "",
                      `${pathname}?${newParams.toString()}`
                    );
                  }
                  }
                  maxVisible={5}
                />
              </>
            )}
          </div>
        </div>
        <BottomList
          data={lifeStyleData.bottomList}
          title={lifeStyleData.bottomList.listTitle}
          subtitle={lifeStyleData.bottomList.listSubTitle}
        />
        <div className="mt-[80px] xl:mt-[150px]">
          <LineBanner data={lifeStyleData.lineBanner} />
        </div>
      </div>
    </div>
  );
}

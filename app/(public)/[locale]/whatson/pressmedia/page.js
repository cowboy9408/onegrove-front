"use client";

import {
  notFound,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import useSWR from "swr";
import _axios from "@/app/lib/axios";
import { useTranslations, useLocale } from "next-intl";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import BoardList from "@/app/components/whatson/pm/BoardList";
import BottomList from "@/app/components/common/BottomList/bottomList";
import Nodata from "@/app/components/common/NoData/nodata";
import Pagination from "@/app/components/common/Pagenation/index";

// fetcher 함수
const fetcher = (url) => _axios.get(url).then((res) => res.data || []);
const fetcher2 = (url) => _axios.get(url).then((res) => res.data?.data || []);

export default function PressMedia() {
  const pathname = usePathname();
  const dict = useTranslations();
  const currentLocale = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [page, setPage] = useState(searchParams.get("page") || 1);

  const basePath = pathname
    ? currentLocale === "en"
      ? pathname.split("/").slice(3, 4).join("/")
      : pathname.split("/").slice(2, 4).join("/")
    : null;

  // listData api
  const {
    data: pressList = [],
    error,
    isLoading,
  } = useSWR(
    currentLocale ? `/api/v1/press?lang=${currentLocale}&currentPageNo=${page}` : null,
    fetcher,
  );

  //하단 이벤트 리스트
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher2,
  );

  useEffect(() => {
    console.log(pressList)
  }, [pressList]);

  useEffect(() => {
    const currentPage = searchParams.get("page") || 1;
    setPage(currentPage);
  }, [searchParams]);

  const pressMediaData = {
    mainImg: {
      title: dict("whatsOnSubMain.pressMedia.title"),
      subtitle: <>{dict("whatsOnSubMain.pressMedia.subTitle")}</>,
      src: "/images/whatson/kv.png",
      alt: dict("whatsOnSubMain.title"),
    },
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
          id: 2,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list2.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.2.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.2.desc`)}</>,
          url: "/whatson/14",
        },
        {
          id: 4,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/banner/kyobobook.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.4.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.4.desc`)}</>,
          url: "/whatson/16",
        },
        {
          id: 5,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list5.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.5.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.5.desc`)}</>,
          url: "/whatson/17",
        },
      ],
    },
  };

  if (error) {
    notFound();
  }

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

          {isLoading ? (
            <p className="text-center">로딩 중...</p>
          ) : pressList?.data?.length < 1 ? (
            <Nodata description={""} lang={currentLocale} />
          ) : (
            <>
              <BoardList data={pressList?.data} path={basePath} />
              <Pagination
                current = {pressList?.pageable?.currentPageNo || 1}
                totalPages = {pressList?.pageable?.totalPages || 1}
                onChange = {(pageNumber) => {
                  const params = new URLSearchParams(searchParams);
                  params.set('page', pageNumber.toString());
                  router.push(`${pathname}?${params.toString()}`);
                }}
                maxVisible = {5}
              />
            </>
          )}

          { eventRandomList?.length > 1 ? (
            <BottomList
              data={eventRandomList || []}
              title={dict(`bottomList.listData.listTitle`)}
              subtitle={dict(`bottomList.listData.listSubTitle`)}
            />
          ) : (<></>)}
          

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

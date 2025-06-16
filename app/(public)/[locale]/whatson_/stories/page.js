"use client";

import {
  notFound,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import React, { useEffect, useState } from "react";
import useSWR from "swr";
import _axios from "@/app/lib/axios";
import { useTranslations, useLocale } from "next-intl";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import Nodata from "@/app/components/common/NoData/nodata";
import Pagination from "@/app/components/common/Pagenation/index";
import ListCol2 from "@/app/components/whatson/stories/ListCol2";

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
    data: storiesList = [],
    error,
    isLoading,
  } = useSWR(
    currentLocale
      ? `/api/v1/stories?lang=${currentLocale}&currentPageNo=${page}`
      : null,
    fetcher,
  );

  //하단 이벤트 리스트
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher2,
  );

  useEffect(() => {
    console.log(storiesList);
  }, [storiesList]);

  useEffect(() => {
    const currentPage = searchParams.get("page") || 1;
    setPage(currentPage);
  }, [searchParams]);

  // 추후 삭제 데이터
  const storiesData = {
    mainImg: {
      title: dict("whatsOnSubMain.stories.title"),
      subtitle: <>{dict("whatsOnSubMain.stories.subTitle")}</>,
      src: "/images/whatson/stories/kv.png",
      alt: dict("whatsOnSubMain.title"),
    },
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("whatsOnSubMain.lineBanner.title"),
      title: dict("whatsOnSubMain.lineBanner.title"),
      desc: dict("whatsOnSubMain.lineBanner.desc"),
      url: "/about",
    },
  };

  if (error) {
    notFound();
  }

  return (
    <div className="mx-auto whatson-inside">
      <KeyVisual data={storiesData} />

      <div className="content-wrap">
        <div className="mt-[60px] lg:mt-[120px]">
          <h3 className="text-f20 lg:text-f32 font-chap font-normal text-center text-themeBlack">
            {dict(`whatsOnSubMain.stories.list.listTitle`)}
          </h3>
          <p className="mt-1 text-center text-themeBlack lg:text-f18 font-medium">
            {dict(`whatsOnSubMain.stories.list.listDesc`)}
          </p>

          {isLoading ? (
            <p className="text-center"></p>
          ) : storiesList?.data?.length < 1 ? (
            <Nodata description={""} lang={currentLocale} />
          ) : (
            <>
              <ListCol2 data={storiesList?.data} path={basePath} />

              <Pagination
                current={storiesList?.pageable?.currentPageNo || 1}
                totalPages={storiesList?.pageable?.totalPages || 1}
                onChange={(pageNumber) => {
                  const params = new URLSearchParams(searchParams);
                  params.set("page", pageNumber.toString());
                  router.push(`${pathname}?${params.toString()}`);
                }}
                maxVisible={5}
              />
            </>
          )}

          {eventRandomList?.length > 1 ? (
            <BottomList
              data={eventRandomList || []}
              title={dict(`bottomList.listData.listTitle`)}
              subtitle={dict(`bottomList.listData.listSubTitle`)}
            />
          ) : (
            <></>
          )}

          <div className="mt-[60px] xl:mt-[120px]">
            <LineBanner
              data={storiesData?.lineBanner}
              large={storiesData?.lineBanner?.large}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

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
import Pagination from "@/app/components/common/Pagenation";
import ListCol2 from "@/app/components/whatson/stories/ListCol2";
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";

// fetcher 함수
const fetcher = (url) => _axios.get(url).then((res) => res.data || []);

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

  //sub main
  const { data: subMain } = useSWR(
    `/api/v1/event-promotion/sub?lang=${currentLocale}`,
    fetcher,
  );

  useEffect(() => {
    if (subMain) {
      console.log("subMain", subMain);
    }
  }, [subMain]);

  //공통 하단 이벤트 리스트
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher,
  );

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
  };

  //공통 하단 배너
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0102?lang=${currentLocale}` : null,
    fetcher,
  );

  if (error) {
    notFound();
  }

  return (
    <div className="mx-auto whatson-inside">
      {/*<KeyVisual data={subMain?.data?.keyVisuals} />*/}
      <KeyVisualNoApi data={storiesData} />
      <div className="wrap">
        <div className="mt-[60px] lg:mt-[120px]">
          <div className=" w-full px-5 box-border">
            <h3 className="text-f24 lg:text-f32 font-chap font-normal text-center text-themeBlack">
              {dict(`whatsOnSubMain.stories.list.listTitle`)}
            </h3>

            <p className="mt-1 text-center text-themeBlack text-f14 lg:text-f18 font-medium">
              {dict(`whatsOnSubMain.stories.list.listDesc`)}
            </p>
          </div>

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

          <BottomList
            data={eventRandomList?.data || []}
            title={dict(`bottomList.listData.listTitle`)}
            subtitle={dict(`bottomList.listData.listSubTitle`)}
          />

          <div className="mt-[60px] xl:mt-[120px]">
            <LineBanner data={banner} />
          </div>
        </div>
      </div>
    </div>
  );
}

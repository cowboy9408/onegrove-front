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
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";

// fetcher 함수
const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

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
    currentLocale
      ? `/api/v1/press?lang=${currentLocale}&currentPageNo=${page}`
      : null,
    fetcherOnly,
  );

  //공통 하단 이벤트 리스트
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher,
  );

  //sub main
  const { data: subMain } = useSWR(
    `/api/v1/event-promotion/sub?lang=${currentLocale}`,
    fetcher,
  );

  //공통 하단 배너
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0102?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  useEffect(() => {
    console.log(pressList);
  }, [pressList]);

  useEffect(() => {
    const currentPage = searchParams.get("page") || 1;
    setPage(currentPage);
  }, [searchParams]);

  const pressMediaData = {
    mainImg: {
      title: dict("whatsOnSubMain.pressMedia.title"),
      subtitle: <>{dict("whatsOnSubMain.pressMedia.subTitle")}</>,
      src: "/images/pressmedia/kv.png",
      alt: dict("whatsOnSubMain.title"),
    },
  };

  if (error) {
    notFound();
  }

  return (
    <div className="mx-auto whatson-inside">
      {/*<KeyVisual data={subMain?.keyVisuals} />*/}
      <KeyVisualNoApi data={pressMediaData} />
      <div className="wrap">
        <div className="mt-[60px] lg:mt-[120px]">
          <div className=" w-full px-5 box-botder">
            <h3 className="text-f20 lg:text-f32 font-chap font-normal text-center text-themeBlack">
              {dict(`whatsOnSubMain.pressMedia.list.listTitle`)}
            </h3>
            <p className="mt-1 text-center text-themeBlack lg:text-f18 font-medium">
              {dict(`whatsOnSubMain.pressMedia.list.listDesc`)}
            </p>
          </div>

          {isLoading ? (
            <p className="text-center"></p>
          ) : pressList?.data?.length < 1 ? (
            <Nodata description={""} lang={currentLocale} />
          ) : (
            <div className="mt-10 px-5 lg:mt-[52px] w-full max-w-[1240px] mx-auto h-fit overflow-hidden ">
              <BoardList data={pressList?.data} path={basePath} />
              <Pagination
                current={pressList?.pageable?.currentPageNo || 1}
                totalPages={pressList?.pageable?.totalPages || 1}
                onChange={(pageNumber) => {
                  const params = new URLSearchParams(searchParams);
                  params.set("page", pageNumber.toString());
                  router.push(`/${pathname}?${params.toString()}`);
                }}
                maxVisible={5}
              />
            </div>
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
            <LineBanner data={banner} />
          </div>
        </div>
      </div>
    </div>
  );
}

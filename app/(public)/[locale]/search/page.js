"use client";
import React, { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import FullImage from "@/app/components/work/FullImage/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import Tab from "@/app/components/common/Tab/Tab";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import Nodata from "@/app/components/common/NoData/nodata";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function Search({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [content, setContent] = useState(null);

  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=3`,
    fetcher,
  );
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0102?lang=${currentLocale}` : null,
    fetcherOnly,
  );
  return (
    <>
      {content === null ? (
        <Nodata description={dict("search.nodata")} lang={currentLocale} />
      ) : (
        // 콘텐츠 있을 때
        <></>
      )}
    </>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import KeyVisual from "@/app/components/main/KeyVisual/page";
import Whatson from "@/app/components/main/Whatson/page";
import InOnegrove from "@/app/components/main/InOnegrove/page";
import Works from "@/app/components/main/Works/page";
import BigBanner from "@/app/components/common/BigBanner/page";
import LineBanner from "@/app/components/common/LineBanner/page";
import _axios from "@/app/lib/axios";
import useSWR from "swr";

const fetcher = (url) => _axios.get(url).then((res) => res?.data || []);

export default function MainPage({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [mainAllData, setMainAllData] = useState([]);
  const [bannerData, setBannerData] = useState(null);

  const { data: mainDataList } = useSWR(
    `/api/v1/main?lang=${currentLocale}`,
    fetcher,
  );

  const { data: bannerDataList } = useSWR(
    `/api/v1/banner/detail/bn0101?lang=${currentLocale}`,
    fetcher,
  );

  useEffect(() => {
    if (mainDataList) {
      console.log(mainDataList);
      setMainAllData(mainDataList);
    }
  }, [mainDataList]);

  useEffect(() => {
    if (bannerDataList) {
      console.log(bannerDataList);
      setBannerData(bannerDataList);
    }
  }, [bannerDataList]);

  return (
    <div className="relative mx-auto xl:min-w-[1280px] lg:px-0 ">
      <KeyVisual data={mainAllData?.keyVisualList} />
      <div className="bg-white min-h-[50vh]">
        <div className="max-w-[1240px] px-0 lg:px-0 mx-auto min-h-[50vh]">
          {(mainAllData?.whatRes && mainAllData?.whatContentList?.length > 0) && (
            <Whatson data={mainAllData?.whatRes} listdata={mainAllData?.whatContentList} />
          )}
          {mainAllData?.lifeRes &&
            <InOnegrove data={mainAllData?.lifeRes} />
          }
        
        </div>
          
          {mainAllData?.workRes && (
            <Works data={mainAllData?.workRes} />
          )}
          {mainAllData?.linkedContentRes && (
            <BigBanner data={mainAllData?.linkedContentRes} />
          )}
          
          
          <div className="mt-[60px] lg:mt-[120px]">
            {bannerData && (
              <LineBanner data={bannerData} />
            )}
          </div>
          
          
      </div>
    </div>
  );
}

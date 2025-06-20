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

  const mainData = {
    keyvisual: {
      src: "/images/main/img_main_visual1.png",
      alt: dict("mainPage.keyvisual.title"),
      title: dict("mainPage.keyvisual.title"),
      subtitle: dict("mainPage.keyvisual.subtitle"),
    },
    whatson: {
      src: "/images/main/img_main_whatson1.png",
      alt: dict("mainPage.keyvisual.title"),
      title: dict("mainPage.whatsOn.title"),
      subtitle: <>{dict("mainPage.whatsOn.subtitle")}</>,
      slideData: [
        {
          id: 1,
          tag: dict("mainPage.whatsOn.slideData.1.tag"),
          title: dict("mainPage.whatsOn.slideData.1.title"),
          text: <>{dict("mainPage.whatsOn.slideData.1.text")}</>,
          img: "/images/main/img_whatson_list_new1.png",
          link: "/whatson/details/5",
        },
        {
          id: 2,
          tag: dict("mainPage.whatsOn.slideData.2.tag"),
          title: dict("mainPage.whatsOn.slideData.2.title"),
          text: <>{dict("mainPage.whatsOn.slideData.2.text")}</>,
          img: "/images/main/img_whatson_list_2.png",
          link: "/whatson/details/3",
        },
      ],
    },
    inOnegrove: {
      src: "/images/main/img_main_whatson.png",
      alt: dict("mainPage.inOnegrove.title"),
      title: dict("mainPage.inOnegrove.title"),
      subtitle: <>{dict("mainPage.inOnegrove.subtitle")}</>,
      slideData: [
        {
          id: 1,
          title: dict("mainPage.inOnegrove.slideData.1.title"),
          text: <>{dict("mainPage.inOnegrove.slideData.1.text")}</>,
          img: "/images/main/img_inonegrove_list1.png",
          link: "/lifestyle/31",
        },
        {
          id: 2,
          title: dict("mainPage.inOnegrove.slideData.2.title"),
          text: <>{dict("mainPage.inOnegrove.slideData.2.text")}</>,
          img: "/images/main/img_inonegrove_list2.png",
          link: "/lifestyle/34",
        },
        {
          id: 3,
          title: dict("mainPage.inOnegrove.slideData.3.title"),
          text: <>{dict("mainPage.inOnegrove.slideData.3.text")}</>,
          img: "/images/main/img_inonegrove_list3.png",
          link: "/lifestyle/33",
        },
      ],
    },
    works: {
      src: "/images/main/img_main_whatson.png",
      alt: dict("mainPage.works.title"),
      title: dict("mainPage.works.title"),
      subtitle: <>{dict("mainPage.works.subtitle")}</>,
      slideData: [
        {
          id: 1,
          img: "/images/main/img_works_list1.png",
        },
        {
          id: 2,
          img: "/images/main/img_works_list2.png",
        },
        {
          id: 3,
          img: "/images/main/img_works_list3.png",
        },
        {
          id: 4,
          img: "/images/main/img_works_list4.png",
        },
        {
          id: 5,
          img: "/images/main/img_works_list5.png",
        },
        {
          id: 6,
          img: "/images/main/img_works_list1.png",
        },
        {
          id: 7,
          img: "/images/main/img_works_list2.png",
        },
        {
          id: 8,
          img: "/images/main/img_works_list3.png",
        },
        {
          id: 9,
          img: "/images/main/img_works_list4.png",
        },
        {
          id: 10,
          img: "/images/main/img_works_list5.png",
        },
      ],
    },
    banner: {
      src: "/images/main/banner.png",
      alt: dict("mainPage.banner.title"),
      title: dict("mainPage.banner.title"),
      semiTitle: <>{dict("mainPage.banner.semiTitle")}</>,
      description: <>{dict("mainPage.banner.description")}</>,
      url: "/whatson/details/1",
    },
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("mainPage.lineBanner.title"),
      title: dict("mainPage.lineBanner.title"),
      desc: dict("mainPage.lineBanner.desc"),
      url: "/about",
    },
  };

  return (
    <div className="relative mx-auto xl:min-w-[1280px] lg:px-0 ">
      <KeyVisual data={mainAllData?.keyVisualList} />
      <div className="bg-white min-h-[50vh]">
        <div className="max-w-[1240px] px-[20px] lg:px-0 mx-auto min-h-[50vh]">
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

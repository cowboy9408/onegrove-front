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

const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function AboutPage({ params }) {
  const dict = useTranslations();
  const { locale } = params;
  const currentLocale = useLocale();
  const aboutData = {
    mainImg: [
      {
        keyVisualPc: "/images/about/bg_gettinghere.png",
        keyVisualMo: "/images/about/bg_gettinghere.png",
        alt: dict("about.title"),
        keyVisualTitle: dict("about.title"),
        keyVisualSubTitle: <>{dict("about.subtitle")}</>,
      },
    ],
  };

  const tabData = [
    {
      id: 0,
      value: "subway",
      title: dict("about.tabData.1.title"),
      map: dict("about.tabData.1.map"),
      contents: [
        {
          badge: dict("about.tabData.1.contents.1.badge"),
          badgeColor: dict("about.tabData.1.contents.1.badgeColor"),
          title: <>{dict("about.tabData.1.contents.1.title")}</>,
          subtitle: <>{dict("about.tabData.1.contents.1.subtitle")}</>,
        },
        {
          badge: dict("about.tabData.1.contents.2.badge"),
          badgeColor: dict("about.tabData.1.contents.2.badgeColor"),
          title: <>{dict("about.tabData.1.contents.2.title")}</>,
          subtitle: <>{dict("about.tabData.1.contents.2.subtitle")}</>,
        },
        {
          badge: dict("about.tabData.1.contents.3.badge"),
          badgeColor: dict("about.tabData.1.contents.3.badgeColor"),
          title: <>{dict("about.tabData.1.contents.3.title")}</>,
          subtitle: <>{dict("about.tabData.1.contents.3.subtitle")}</>,
        },
      ],
    },
    {
      id: 1,
      value: "bus",
      title: dict("about.tabData.2.title"),
      map: dict("about.tabData.2.map"),
      contents: [
        {
          badge: dict("about.tabData.2.contents.1.badge"),
          badgeColor: dict("about.tabData.2.contents.1.badgeColor"),
          title: <>{dict("about.tabData.2.contents.1.title")}</>,
          subtitle: <>{dict("about.tabData.2.contents.1.subtitle")}</>,
        },
      ],
    },
    {
      id: 2,
      value: "bicycle",
      title: dict("about.tabData.3.title"),
      map: dict("about.tabData.3.map"),
      contents: [
        {
          badge: dict("about.tabData.3.contents.1.badge"),
          badgeColor: dict("about.tabData.3.contents.1.badgeColor"),
          title: <>{dict("about.tabData.3.contents.1.title")}</>,
          subtitle: <>{dict("about.tabData.3.contents.1.subtitle")}</>,
        },
      ],
    },
  ];

  //공통 하단 배너
  const { data: banner = {} } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0105?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  return (
    <div className="mx-auto">
      <KeyVisual data={aboutData?.mainImg} />
      <div className="wrap">
        <Tab tabData={tabData}></Tab>
        {/*  <BottomList data={aboutData.banner}
            title={dict(`bottomList.listData.title`)}
            subtitle={dict(`bottomList.listData.listSubTitle`)}
          /> */}
        <div className="mt-[80px] lg:mt-[150px]">
          <LineBanner data={banner} />
        </div>
      </div>
    </div>
  );
}

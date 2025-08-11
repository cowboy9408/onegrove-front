"use client";
import React, { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import FullImage from "@/app/components/work/FullImage/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import _axios from "@/app/lib/axios";
import useSWR from "swr";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function WorkPage({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const { locale } = params;
  const [submainData, setSubmainData] = useState([]);
  const [detailId, setDetailId] = useState(null);

  //공통 하단 이벤트 리스트
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher,
  );

  // work submain
  const { data: workSubmain } = useSWR(
    currentLocale ? `/api/v1/work?lang=${currentLocale}` : null,
    fetcherOnly,
    {
      fallbackData: {},
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    },
  );

  // 공통 하단 배너
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0104?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  useEffect(() => {
    if (Array.isArray(workSubmain?.keyVisualList)) {
      setSubmainData(
        workSubmain.keyVisualList.map((visual) => ({
          keyVisualTitle: visual.title,
          keyVisualSubTitle: visual.subTitle,
          keyVisualPc: visual.pcImg?.path,
          keyVisualMo: visual.moImg?.path,
        })),
      );
      
      // 도메인에 따라 detailId 설정
      const hostname = window.location.hostname;
      let domainDetailId;
      
      if (hostname === 'front-dev.onegrove.kr') {
        domainDetailId = 100;
      } else if (hostname === 'onegrove.kr' || hostname === 'www.onegrove.kr') {
        domainDetailId = 9;
      } else {
        // 로컬 개발 환경이나 다른 도메인의 경우 기존 로직 사용
        // domainDetailId = workSubmain?.contentList[0]?.contentId;
        domainDetailId = 100;
      }
      
      setDetailId(domainDetailId);
    } else {
      setSubmainData([]);
    }
  }, [workSubmain]);

  const workData = {
    leasing: {
      img: {
        src: "/images/work/img_leasing_bg.png",
        src2: "/images/work/img_leasing_bg2.png",
        alt: dict("work.leasing.title"),
        title: dict("work.leasing.title"),
        subtitle: <>{dict("work.leasing.subtitle")}</>,
        MoSubtitle: <>{dict("work.leasing.subtitle")}</>,
        description: <>{dict("work.leasing.description")}</>,
        MoDescription: <>{dict("work.leasing.description")}</>,
        button: dict("work.leasing.button"),
        url: dict("work.leasing.download"),
      },
    },
    outdoor: {
      img: {
        src: "/images/work/img_outdoor_bg.png",
        src2: "/images/work/img_outdoor_bg2.png",
        alt: dict("work.outdoor.title"),
        title: dict("work.outdoor.title"),
        subtitle: <>{dict("work.outdoor.subtitle")}</>,
        MoSubtitle: <>{dict("work.outdoor.subtitle")}</>,
        description: <>{dict("work.outdoor.description")}</>,
        MoDescription: <>{dict("work.outdoor.description")}</>,
        button: dict("work.outdoor.button"),
        url: "/",
      },
    },
    excellence: {
      img: {
        src: "/images/work/img_excellence_bg.png",
        src2: "/images/work/img_excellence_bg2.png",
        alt: dict("work.excellence.title"),
        title: dict("work.excellence.title"),
        subtitle: <>{dict("work.excellence.subtitle")}</>,
        MoSubtitle: <>{dict("work.excellence.subtitle")}</>,
        description: <>{dict("work.excellence.description")}</>,
        MoDescription: <>{dict("work.excellence.description")}</>,
        button: dict("work.excellence.button"),
      },
      url: `/whatson/stories/${detailId}`
      // url: detailId === null ? "" : `/work/${detailId}`,
    },
  };

  return (
    <div className="">
      <KeyVisual data={submainData} />
      <div className="wrap">
        {Array.isArray(workSubmain?.contentList) &&
          workSubmain.contentList.length > 0 && (
            <div className="w-full mx-auto xl:max-w-[1760px] box-border">
              <InOnegrove data={workSubmain.contentList} />
            </div>
          )}

        <div>
          <FullImage data={workData.leasing} />
        </div>
        <div>
          <FullImage data={workData.outdoor} />
        </div>
        <div>
          <FullImage data={workData.excellence} />
        </div>
        {/* <BottomList
          data={workData.bottomList}
          title={dict(`bottomList.listData.listTitle`)}
          subtitle={dict(`bottomList.listData.listSubTitle`)}
        /> */}
        {/* <BottomList
          maxLength={2}
          data={Array.isArray(eventRandomList) ? eventRandomList : []}
          title={dict(`bottomList.listData.listTitle`)}
          subtitle={dict(`bottomList.listData.listSubTitle`)}
        />
        <div className="mt-[80px] lg:mt-[150px] px-0 lg:px-[30px] xl:max-w-[1260px] lg:mx-auto"></div> */}
        <div className="mt-[80px] lg:mt-[150px]">
          <LineBanner data={banner} />
        </div>
      </div>
    </div>
  );
}

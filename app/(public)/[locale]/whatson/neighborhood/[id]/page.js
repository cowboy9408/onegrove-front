"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { notFound } from "next/navigation";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import useSWR from "swr";
import _axios from "@/app/lib/axios";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function NeighborhoodDetail() {
  const { id } = useParams();
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [currentData, setCurrentData] = useState(null);

  //공통 하단 이벤트 리스트
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=3`,
    fetcher,
  );

  // 공통 하단 배너
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0102?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  const data = {
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("about.lineBanner.title"),
      title: dict("about.lineBanner.title"),
      desc: dict("about.lineBanner.desc"),
      url: "/about",
    },
  };

  useEffect(() => {
    if (id) {
      const detailAllData = dict
        .raw(`whatsOnSubMain.neighborhood.detail`)
        .find((item) => item.id === id);

      setCurrentData(
        detailAllData
          ? {
              title: detailAllData?.title,
              subTitle: detailAllData?.subTitle,
              imgCaption: detailAllData?.imgCaption,
              description: detailAllData?.description,
              link: detailAllData?.link,
              img: `/images/whatson/neighborhood/${id}/img.png`,
            }
          : null,
      );
    }
  }, [id]);

  useEffect(() => {
    console.log(currentData, "data");
  }, [currentData]);

  if (currentData === undefined) {
    console.log("currentData is null", currentData);
    notFound();
  }

  if (!currentData) {
    console.log("currentData is null", currentData);
    return <div></div>;
  }

  return (
    <div className="detail-wrap">
      <div className="max-w-[1120px] w-full px-5 box-border mx-auto">
        <div className="w-full mx-auto px-5 max-w-[1280px] box-border ">
          <h1 className="text-f28 font-bold text-center xl:text-f44">
            {currentData?.title}
          </h1>
          <p className="text-f18 text-themeBlack text-center font-bold lg:mt-2.5">
            {currentData.subTitle}
          </p>
        </div>

        <div className="mt-10 lg:mt-20 ">
          <Image
            src={currentData?.img}
            alt={"img"}
            width={1080}
            height={678}
            className="w-full"
          />
          {currentData?.imgCaption && (
            <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-5 leading-[150%] opacity-80">
              {currentData?.imgCaption}
            </p>
          )}
        </div>
        <p className="mt-[60px] lg:mt-[100px] lg:max-w-[900px] w-full mx-auto text-f20 font-normal text-themeblack whitespace-pre-line">
          {currentData?.description}
        </p>

        <a
          href={currentData.link}
          target={"_blank"}
          className="button-basic bg-themeBlack hover:bg-themeBlack mt-8 lg:mt-10 mx-auto"
        >
          <span className="txt">
            {dict("whatsOnSubMain.neighborhood.detailLinkBtn")}
          </span>
        </a>
      </div>
      <BottomList
        data={eventRandomList || []}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      <div className="mt-[80px] xl:mt-[150px]">
        <LineBanner data={banner} />
      </div>
    </div>
  );
}

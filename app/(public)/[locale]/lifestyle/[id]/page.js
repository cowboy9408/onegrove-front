"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import Editor from "@/app/components/common/editor/editor";
import GridList from "@/app/components/lifestyle/detail/GridListApi/gridList";
import BrandInfo from "@/app/components/lifestyle/detail/BrandInfo/brandInfo";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useLocale, useTranslations } from "next-intl";
import { notFound } from "next/navigation";
import { facebook } from "@images/icon/ic-40-sns-facebook.svg";

const fetcher = (url) => _axios.get(url).then((res) => res.data.data);

export default function Detail() {
  const { id } = useParams();
  const [currentData, setCurrentData] = useState({});
  const dict = useTranslations();
  const currentLocale = useLocale();
  const data = {
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: "lifestyle",
      title: dict("lifeStyle.lineBanner.title"),
      desc: dict("lifeStyle.lineBanner.desc"),
      url: "/about",
    },
    listTitle: "Walk, shop, eat and drink in One Grove",

    bottomList: {
      listTitle: <>{dict(`bottomList.listData.listTitle`)}</>,
      listSubTitle: <>{dict(`bottomList.listData.listSubTitle`)}</>,
      list: [
        {
          //디-라이프스타일
          id: 2,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list2.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.2.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.2.desc`)}</>,
          url: "/whatson/14",
        },
        {
          //교보
          id: 4,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/banner/kyobobook.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.4.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.4.desc`)}</>,
          url: "/whatson/16",
        },
        {
          // 라운지엑스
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

  //상세 api
  const {
    data: detailData,
    error,
    isLoading,
  } = useSWR(
    id ? `/api/v1/brand/detail/${id}?lang=${currentLocale}` : null,
    fetcher,
  );

  useEffect(() => {
    if (id) {
      console.log(detailData);
      const snsArr = [
        { name: "instagram", link: detailData?.instagram || null },
        { name: "facebook", link: detailData?.facebook || null },
        { name: "x", link: detailData?.twitter || null },
        { name: "youtube", link: detailData?.youtube || null },
        { name: "blog", link: detailData?.blog || null },
      ].filter((item) => item.link && item.link !== "");
      console.log(snsArr);

      setCurrentData({
        brandInfo: {
          call: detailData?.tel || null,
          address: detailData?.location || null,
          web: detailData?.homeUrl || null,
          sns: [...snsArr],
        },
      });
    } else {
      // setCurrentData(null);
    }
  }, [detailData, id]);

  useEffect(() => {
    console.log(currentLocale.brandInfo);
  }, [currentData]);

  if (isLoading)
    return <div className="mt-[100px] text-center">Loading...</div>;
  // if (error) return notFound();
  if (!detailData) return <></>;

  return (
    <div>
      <div className="detail-wrap">
        <div className="w-full mx-auto px-5 xl:max-w-[1280px] box-border">
          <h1 className="text-f28 font-bold text-center xl:text-f44">
            {detailData?.name}
          </h1>
          <div
            className="mt-[6px] xl:mt-[12px] font-bold text-f14 xl:text-f18 text-center whitespace-pre-line text-themeBlack"
            dangerouslySetInnerHTML={{ __html: detailData?.thumbText }}
          ></div>
        </div>

        <div className="relative w-full h-full min-h-[160px] aspect-[360/160] xl:aspect-[1920/420] mt-[40px] overflow-hidden xl:max-h-[420px] xl:mt-[120px] ">
          <Image
            src={detailData?.mainPcImg?.path || ""}
            alt={detailData?.mainPcImg?.classification || "main image"}
            width={1920}
            height={420}
            unoptimized
            className="absolute hidden object-cover w-full -translate-x-1/2 -translate-y-1/2 xl:block top-1/2 left-1/2"
          />
          <Image
            src={detailData?.mainMoImg?.path || ""}
            alt={detailData?.mainMoImg?.classification || "main image"}
            width={720}
            height={320}
            unoptimized
            className="block object-cover w-full h-full xl:hidden"
          />
        </div>
        <Editor data={detailData?.content} />
        <GridList data={detailData} lang={currentLocale} />

        <BrandInfo data={currentData?.brandInfo} />
      </div>
      {window.location.pathname}
      <BottomList
        path={window.location.pathname}
        data={data.bottomList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      <div className="mt-[80px] xl:mt-[150px]">
        <LineBanner data={data.lineBanner} />
      </div>
    </div>
  );
}

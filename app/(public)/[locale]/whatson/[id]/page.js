"use client";

import { useParams, usePathname } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { useLocale, useTranslations } from "next-intl";
import BrandBanner from "@/app/components/whatson/event/brandbanner/BrandBanner";
import { notFound } from "next/navigation";
import Editor from "@/app/components/common/editor/editor";
import useSWR from "swr";
import _axios from "@/app/lib/axios";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);

export default function Detail() {
  const dict = useTranslations("");
  const { id } = useParams();
  const pathname = usePathname(); // usePathname 직접 사용
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [bList, setBList] = useState([]);
  const [isValid, setIsValid] = useState(true);
  const currentLocale = useLocale();

  const bottomList = [
    {
      //디라이프스타일
      id: 2,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/banner/thelifestyle.png",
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
      //팀홀튼 > 라운지 엑스로 변경
      id: 5,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/whatson/list5.png",
      alt: "lifestyle",
      title: <>{dict(`bottomList.listData.list.5.title`)}</>,
      desc: <>{dict(`bottomList.listData.list.5.desc`)}</>,
      url: "/whatson/17",
    },
  ];

  useEffect(() => {
    setBList(bottomList.filter((item) => item.id !== Number(id)).slice(-3, 4));
  }, [id]);

  useEffect(() => {
    if (pathname) {
      const desiredPath = pathname.match(/\/[^/]+$/);
      if (desiredPath) {
        setBasePath(desiredPath[0]);
      } else {
        setBasePath(pathname);
      }
      setIsReady(true);
    }
  }, [pathname]);

  // if (!isValid) {
  //   // fallback을 사용하여 notFound를 렌더링
  //   notFound(); // Next.js가 404 페이지로 redirect
  //   return null;
  // }
  const {
    data: currentData,
    error,
    isLoading,
  } = useSWR(
    id ? `/api/v1/event-promotion/${id}?lang=${currentLocale}` : null,
    fetcher,
  );
  const bannerData = {
    title: currentData?.brandName,
    desc: currentData?.brandDescription,
    url: currentData?.brandMasterId,
    img: currentData?.bannerImgPc,
    moImg: currentData?.bannerImgMo,
  };
  useEffect(() => {
    if (currentData) {
      console.log("상세 불러오기:", currentData);
    }
  }, [currentData]);
  if (error) return notFound();
  if (isLoading) return <>loading</>;
  return (
    <div className="mt-[144px] xl:mt-[240px] ">
      <div className="whatson-detail detail-wrap box-border">
        <div className="h-full relative xl:w-full xl:max-h-[540px]">
          <div className=" w-full box-border text-center">
            <h1 className=" px-5 text-f28 font-bold text-center text-black break-words break-keep xl:text-f44">
              {currentData?.title}
            </h1>
            <p className="mt-[6px] text-f14 text-themeGray66 font-normal xl:mt-2.5 xl:text-f16 opacity-80">
              {currentData?.startDate}
              {currentData?.endDate
                ? `~ ${currentData?.endDate}`
                : `~ ${currentData?.endInput}`}
            </p>
          </div>
        </div>
        <div className="w-full mt-[40px] mx-auto px-5 box-border xl:mt-[100px] xl:w-[1280px] xl:px-[100px]">
          <Image
            src={currentData?.imgBodyPc}
            alt={"img"}
            width={1080}
            height={715}
            unoptimized
            className="w-full"
          />
        </div>

        <div className="w-full mx-auto px-5 xl:max-w-[1280px] box-border xl:mt-[100px] mt-[60px]">
          <div className="w-full xl:max-w-[980px] xl:px-10 mx-auto">
            <Editor data={currentData?.content} />
          </div>
        </div>

        {/*{dict.has(`whatsOnSubMain.details.event.${id}.poster.src`) && (*/}
        {/*  <div className="lg:mt-20 mt-[60px] xl:w-fit xl:h-fit mx-auto w-full px-5">*/}
        {/*    <Image*/}
        {/*      src={dict(`whatsOnSubMain.details.event.${id}.poster.src`)}*/}
        {/*      alt={"img"}*/}
        {/*      width={dict(`whatsOnSubMain.details.event.${id}.poster.w`)}*/}
        {/*      height={dict(`whatsOnSubMain.details.event.${id}.poster.h`)}*/}
        {/*      className="w-full h-full object-cover"*/}
        {/*    />*/}
        {/*  </div>*/}
        {/*)}*/}
      </div>
      <BottomList
        data={bList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      <BrandBanner lang={currentLocale} data={bannerData} />
    </div>
  );
}

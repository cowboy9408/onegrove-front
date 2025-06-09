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
import { router } from "next/client";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);

export default function Detail() {
  const dict = useTranslations("");
  const { id } = useParams();
  const currentLocale = useLocale();
  const pathname = usePathname(); // usePathname 직접 사용
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [eventBottomList, setEventBottomList] = useState([]); // 하단 이벤트 리스트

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

  //하단 이벤트 리스트 api
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher,
  );

  const bannerData = {
    title: currentData?.brandName,
    desc: currentData?.brandDescription,
    url: currentData?.brandMasterId,
    img: currentData?.bannerImgPc,
    moImg: currentData?.bannerImgMo,
  };

  //하단 이벤트 리스트
  useEffect(() => {
    if (eventRandomList) {
      console.log(eventRandomList?.data, eventRandomList);
      setEventBottomList(eventRandomList);
    }
  }, [eventRandomList]);

  //en과 ko의 데이터가 다른 경우
  useEffect(() => {
    if (currentData) {
      console.log("상세 불러오기:", currentData);
    }
    if (currentData === null) {
      alert(
        currentLocale === "en"
          ? "The page you are looking for does not exist."
          : "페이지가 존재하지 않습니다.",
      );
      router.push(`${pathname}?lang=${currentLocale}`);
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
        data={eventBottomList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      <BrandBanner lang={currentLocale} data={bannerData} />
    </div>
  );
}

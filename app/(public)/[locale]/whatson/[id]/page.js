"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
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
  const currentLocale = useLocale();
  const pathname = usePathname();
  const [basePath, setBasePath] = useState("");
  const [eventBottomList, setEventBottomList] = useState([]);
  const router = useRouter();

  useEffect(() => {
    if (pathname) {
      const segments = pathname.split("/").filter(Boolean);
      console.log(segments, "e");
      setBasePath(segments[0]);
    }
  }, [pathname]);

  //detail
  const {
    data: currentData,
    error,
    isLoading,
  } = useSWR(
    id ? `/api/v1/event-promotion/${id}?lang=${currentLocale}` : null,
    fetcher,
  );

  //공통 하단 이벤트 리스트 api
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=3`,
    fetcher,
  );

  const bannerData = {
    title: currentData?.brandName,
    desc: currentData?.brandDescription,
    url: currentData?.brandMasterId,
    img: currentData?.bannerImgPc,
    moImg: currentData?.bannerImgMo,
  };

  //공통 하단 이벤트 리스트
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
    if (currentData === null || currentData?.length === 0) {
      alert(
        currentLocale === "en"
          ? "The page you are looking for does not exist."
          : "페이지가 존재하지 않습니다.",
      );
      router.push(`/${basePath}/whatson`);
    }
  }, [basePath, currentData, currentLocale, router]);

  if (error) return notFound();
  if (isLoading) return <></>;
  return (
    <div className="detail-wrap">
      <div className="whatson-detail detail-wrap box-border">
        <div className="h-full relative lg:w-full lg:max-h-[540px]">
          <div className=" w-full box-border text-center">
            <h1 className=" px-5 text-f28 font-bold text-center text-black break-words break-keep lg:text-f44">
              {currentData?.title}
            </h1>
            <p className="mt-[6px] text-f14 text-themeGray66 font-normal lg:mt-2.5 lg:text-f16 opacity-80">
              {currentData?.startDate}
              {currentData?.endDate
                ? `~ ${currentData?.endDate}`
                : `~ ${currentData?.endInput}`}
            </p>
          </div>
        </div>
        <div className="w-full mt-[40px] mx-auto px-5 box-border lg:mt-[100px] lg:w-[1280px] lg:px-[100px]">
          <Image
            src={currentData?.imgBodyPc}
            alt={"img pc"}
            width={1080}
            height={715}
            unoptimized
            className="w-full hidden lg:block"
          />{" "}
          <Image
            src={currentData?.imgBodyMo}
            alt={"img mo"}
            width={320}
            height={160}
            unoptimized
            className="w-full block lg:hidden"
          />
        </div>

        <div className="w-full mx-auto px-5 lg:max-w-[1280px] box-border lg:mt-[100px] mt-[60px]">
          <div className="w-full lg:max-w-[980px] lg:px-10 mx-auto">
            <Editor data={currentData?.content} />
          </div>
        </div>

        {/*{dict.has(`whatsOnSubMain.details.event.${id}.poster.src`) && (*/}
        {/*  <div className="lg:mt-20 mt-[60px] lg:w-fit lg:h-fit mx-auto w-full px-5">*/}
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
        path={basePath}
        data={eventBottomList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />

      {bannerData?.url !== "" || bannerData?.url === null ? (
        <div className=" mt-[60px] lg:mt-[120px]"></div>
      ) : (
        <BrandBanner lang={currentLocale} data={bannerData} />
      )}
    </div>
  );
}

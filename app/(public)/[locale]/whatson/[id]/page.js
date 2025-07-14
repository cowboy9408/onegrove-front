"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { useLocale, useTranslations } from "next-intl";
import BrandBanner from "@/app/components/whatson/event/brandbanner/BrandBanner";
import { notFound } from "next/navigation";
import Editor from "@/app/components/common/editor/editor";
import useSWR from "swr";
import _axios from "@/app/lib/axios";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || null);

export default function Detail() {
  const dict = useTranslations("");
  const { id } = useParams();
  const currentLocale = useLocale();
  const pathname = usePathname();
  const [basePath, setBasePath] = useState("");
  const router = useRouter();
  const [bannerData, setBannerData] = useState({});
  const containerRef = useRef();
  const [prevHeight, setPrevHeight] = useState(0);

  //detail
  const {
    data: currentData,
    error,
    isLoading,
  } = useSWR(
    id ? `/api/v1/event-promotion/${id}?lang=${currentLocale}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    },
  );

  //공통 하단 이벤트 리스트 api
  const { data: eventRandomList, loading } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=3`,
    fetcher,
  );

  //en, ko 데이터 상이한 경우
  useEffect(() => {
    if (currentData === null) {
      alert(
        currentLocale === "en"
          ? "The page you are looking for does not exist."
          : "페이지가 존재하지 않습니다.",
      );
      router.push("/whatson");
    } else {
      setBannerData({
        title: currentData?.brandName,
        desc: currentData?.brandDescription,
        url: currentData?.brandMasterId,
        img: currentData?.bannerImgPc,
        moImg: currentData?.bannerImgMo,
      });
      if (containerRef.current) {
        setPrevHeight(containerRef.current.offsetHeight);
      }
    }
  }, [currentData, currentLocale, router]);

  useEffect(() => {
    if (pathname) {
      const segments = pathname.split("/").filter(Boolean);
      setBasePath(segments[0]);
    }
  }, [pathname]);

  useLayoutEffect(() => {}, []);

  if (currentData === null || currentData?.length === 0) return null;
  if (error) return notFound();
  if (isLoading || loading) return <>loading</>;

  return (
    <div
      className="detail-wrap"
      ref={containerRef}
      style={{
        minHeight: loading ? `${prevHeight}px` : "100px",
        transition: "min-height .2s ease-out",
      }}
    >
      <div className="whatson-detail detail-wrap box-border">
        <div className="h-full relative lg:w-full ">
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
        <div className="w-full mt-[40px] mx-auto px-5 box-border lg:mt-[100px] lg:max-w-[1240px] lg:px-[100px]">
          <Image
            src={currentData?.imgBodyPc}
            alt={"img pc"}
            width={1080}
            height={715}
            unoptimized
            priority
            className="w-full hidden lg:block "
          />{" "}
          <Image
            src={currentData?.imgBodyMo}
            alt={"img mo"}
            width={320}
            height={160}
            unoptimized
            priority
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
        maxLength={3}
        path={basePath}
        data={eventRandomList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      {bannerData && <BrandBanner lang={currentLocale} data={bannerData} />}
    </div>
  );
}

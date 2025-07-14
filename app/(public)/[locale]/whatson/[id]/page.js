"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import Image from "next/image";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { useLocale, useTranslations } from "next-intl";
import BrandBanner from "@/app/components/whatson/event/brandbanner/BrandBanner";
import { notFound } from "next/navigation";
import Editor from "@/app/components/common/editor/editor";
import useSWR from "swr";
import _axios from "@/app/lib/axios";
import "../style.scss";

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
  const [imgLoadCheck, setImgLoadCheck] = useState({
    bannerImg: false,
    imgBody: false,
  });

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
  const { data: eventRandomList } = useSWR(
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

  useEffect(() => {}, [currentData]);

  useEffect(() => {
    if (pathname) {
      const segments = pathname.split("/").filter(Boolean);
      setBasePath(segments[0]);
    }
  }, [pathname]);

  if (currentData === null || currentData?.length === 0) return null;
  if (error) return notFound();
  if (isLoading)
    return (
      <div className="detail-wrap" ref={containerRef}>
        <div className="whatson-detail detail-wrap box-border">
          <div className="h-full relative lg:w-full">
            <div className="w-full box-border text-center">
              <div className="px-5 h-10  animate-pulse rounded" />{" "}
              {/* Title skeleton */}
              <div className="mt-2 h-5 animate-pulse rounded w-1/2 mx-auto" />{" "}
              {/* Date skeleton */}
            </div>
          </div>
          <div className="w-full mt-[40px] mx-auto px-5 box-border lg:mt-[100px] lg:max-w-[1240px] lg:px-[100px]">
            <div className="w-full h-[160px] lg:h-[715px] blur-2xl animate-pulse rounded" />{" "}
            {/* Image skeleton */}
          </div>
          <div className="w-full mx-auto px-5 lg:max-w-[1280px] box-border lg:mt-[100px] mt-[60px]">
            <div className="w-full lg:max-w-[980px] lg:px-10 mx-auto min-h-[100px]">
              <div className="h-20 blur-2xl animate-pulse rounded" />{" "}
              {/* Editor skeleton */}
            </div>
          </div>
        </div>
      </div>
    );

  return (
    <div
      className="detail-wrap"
      ref={containerRef}
      style={{
        minHeight: isLoading ? `${prevHeight}px` : "100vh",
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
          <div className="w-full lg:max-w-[980px] lg:px-10 mx-auto min-h-[100px] overflow-hidden">
            <Editor data={currentData?.content} />
          </div>
        </div>
      </div>
      <BottomList
        maxLength={3}
        path={basePath}
        data={eventRandomList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      {bannerData && <BrandBanner lang={currentLocale} data={bannerData} />}
      {/*<div className="relative flex items-start justify-end mt-[60px] flex-col w-full h-[400px] px-5 pb-[40px] box-border lg:flex-row lg:justify-between lg:items-end lg:h-[380px] lg:mt-[120px] lg:px-[40px] lg:pb-[60px] ">*/}
      {/*  <div className="z-10 flex flex-col lg:flex-[0_0_1200px]  lg:max-w-[calc(100%-236px)] ">*/}
      {/*    <p className="text-f32 font-bold text-white lg:text-f44">*/}
      {/*      {currentData?.brandName}*/}
      {/*    </p>*/}
      {/*    <p className="mt-2 text-white whitespace-pre-line text-f14 lg:text-f16 leading-[1.5] ">*/}
      {/*      {currentData?.brandDescription}*/}
      {/*    </p>*/}
      {/*  </div>*/}
      {/*  <Link*/}
      {/*    href={`/lifestyle/${currentData?.brandMasterId}`}*/}
      {/*    className="mt-5 button-basic bg-themeLGrey z-10 lg:mt-0"*/}
      {/*  >*/}
      {/*    <p className="txt leading-[18px] !font-semibold">*/}
      {/*      {currentLocale === "en"*/}
      {/*        ? "View Brand Details"*/}
      {/*        : "브랜드 자세히 보기"}*/}
      {/*    </p>*/}
      {/*  </Link>*/}
      {/*  <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-h-[300px] max-h-[400px]">*/}
      {/*    <Image*/}
      {/*      src={currentData?.bannerImgPc}*/}
      {/*      alt={"img"}*/}
      {/*      width={1920}*/}
      {/*      height={380}*/}
      {/*      className="w-full h-full object-cover hidden lg:block aspect-[1920/360]"*/}
      {/*    />*/}
      {/*    <Image*/}
      {/*      src={currentData?.bannerImgMo}*/}
      {/*      alt={"img"}*/}
      {/*      width={360}*/}
      {/*      height={400}*/}
      {/*      className="w-full h-full object-cover block lg:hidden aspect-[360/400]"*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*</div>*/}
    </div>
  );
}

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
const fetcher2 = (url) => _axios.get(url).then((res) => res.data || null);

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
  const [useApiOption, setUseApiOption] = useState(0);

  //detail
  const {
    data: currentData,
    error,
    isLoading,
    mutate: mutateApiList
  } = useSWR(
    id ? ( useApiOption === 0 ? `/api/v1/event-promotion/${id}?lang=${currentLocale}` : `/api/v1/work/content?contentId=${id}&lang=${currentLocale}`) : null,
    useApiOption === 0 ? fetcher : fetcher2,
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
    console.log('useApiOption', useApiOption, currentData);
    if (currentData === null) {
      if( useApiOption === 0 ) {
        setUseApiOption(1);
      } else {
        console.log('useApiOption', useApiOption, currentData);
        alert(
          currentLocale === "en"
            ? "The page you are looking for does not exist."
            : "페이지가 존재하지 않습니다.",
        );
        router.push("/whatson");
      }
    } else {
      //bannerData
      setBannerData({
        title: currentData?.brandName,
        desc: currentData?.brandDescription,
        url: currentData?.brandMasterId,
        img: currentData?.bannerImgPc,
        moImg: currentData?.bannerImgMo,
      });

      if (containerRef.current) {
        //height 계산
        setPrevHeight(containerRef.current.offsetHeight);
      }
    }
  }, [currentData, currentLocale, router]);

  useEffect(() => {
    if( useApiOption === 1 ) {
      mutateApiList();
    }
  }, [useApiOption]);

  useLayoutEffect(() => {
    //loading시 scroll issue fix
    if (containerRef.current && !isLoading && currentData) {
      const height = containerRef.current.offsetHeight;
      setPrevHeight(height);
    }
  }, [isLoading, currentData]);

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
              <div className="px-5 h-10  animate-pulse rounded" />
              {/* Title skeleton */}
              <div className="mt-2 h-5 animate-pulse rounded w-1/2 mx-auto" />
              {/* Date skeleton */}
            </div>
          </div>
          <div className="w-full mt-[40px] mx-auto px-5 box-border lg:mt-[100px] lg:max-w-[1240px] lg:px-[100px]">
            <div className="w-full h-[160px] lg:h-[715px] blur-2xl animate-pulse rounded" />
            {/* Image skeleton */}
          </div>
          <div className="w-full mx-auto px-5 lg:max-w-[1280px] box-border lg:pt-[100px] pt-[60px]">
            <div className="w-full lg:max-w-[980px] lg:px-10 mx-auto min-h-[100px]">
              <div className="h-20 blur-2xl animate-pulse rounded" />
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
        <div className="w-full mt-10 mx-auto px-5 box-border lg:mt-[100px] lg:max-w-[1240px] lg:px-[100px]">
          <Image
            src={currentData?.imgBodyPc}
            alt={"img pc"}
            width={1080}
            height={715}
            unoptimized
            priority
            className="w-full hidden lg:block "
            sizes={"(max-width:1024px) 100vw, 1200px"}
          />
          <Image
            src={currentData?.imgBodyMo}
            alt={"img mo"}
            width={320}
            height={160}
            unoptimized
            priority
            className="w-full block lg:hidden"
            sizes="100vw"
          />
        </div>

        <div className="w-full mx-auto px-5 lg:max-w-[1280px] box-border lg:pt-[100px] pt-[60px] overflow-hidden min-h-fit">
          <div className="w-full lg:max-w-[980px] lg:px-10 mx-auto overflow-hidden">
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

      {(bannerData && useApiOption === 0) ? (
        <BrandBanner lang={currentLocale} data={bannerData} />
      ) : (
        <div className="lg:h-[120px] h-[60px]"></div>
      )}
    </div>
  );
}

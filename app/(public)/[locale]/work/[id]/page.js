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
import LineBanner from "@/app/components/common/LineBanner/page";

const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || null);

export default function Detail() {
  //const dict = useTranslations("");
  const { id } = useParams();
  const currentLocale = useLocale();
  const router = useRouter();
  const containerRef = useRef();
  const [prevHeight, setPrevHeight] = useState(0);
  const [bannerData, setBannerData] = useState(null);
  //detail
  const {
    data: currentData,
    error,
    isLoading,
  } = useSWR(
    id ? `/api/v1/work/content?lang=${currentLocale}&contentId=${id} ` : null,
    fetcherOnly,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    },
  );
  const { data: bannerDataList } = useSWR(
    `/api/v1/banner/detail/bn0101?lang=${currentLocale}`,
    fetcherOnly,
  );
  //en, ko 데이터 상이한 경우
  useEffect(() => {
    if (currentData === null) {
      alert(
        currentLocale === "en"
          ? "The page you are looking for does not exist."
          : "페이지가 존재하지 않습니다.",
      );
      router.push("/work");
    } else {
      console.log(currentData);
      if (containerRef.current) {
        //height 계산
        setPrevHeight(containerRef.current.offsetHeight);
      }
    }
  }, [currentData, currentLocale, router]);

  useLayoutEffect(() => {
    //loading시 scroll issue fix
    if (containerRef.current && !isLoading && currentData) {
      const height = containerRef.current.offsetHeight;
      setPrevHeight(height);
    }
  }, [isLoading, currentData]);
  useEffect(() => {
    if (bannerDataList) {
      //console.log(bannerDataList);
      setBannerData(bannerDataList);
    }
  }, [bannerDataList]);
  if (currentData === null) return null;
  if (error) return notFound();
  if (isLoading)
    return (
      <div className="detail-wrap min-h-[100vh] overflow-hidden">
        <div className="inside-detail work-detail" ref={containerRef}>
          <div className="detail-wrap box-border">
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
      </div>
    );

  return (
    <div>
      <div
        className="detail-wrap"
        ref={containerRef}
        style={{
          minHeight: isLoading ? `${prevHeight}px` : "100vh",
          transition: "min-height .2s ease-out",
        }}
      >
        <div className="inside-detail work-detail box-border">
          <div className="h-full relative lg:w-full ">
            <div className=" w-full box-border text-center">
              <h1 className=" px-5 text-f28 font-bold text-left text-black break-words break-keep lg:text-f44 lg:max-w-[940px]  mx-auto">
                {currentData?.title}
              </h1>
              {/*todo 추후 체크*/}
              {/*<p className="mt-[6px] text-f14 text-themeGray66 font-normal lg:mt-2.5 lg:text-f16 opacity-80">*/}
              {/*  {currentData?.startDate} ~ {currentData?.endDate}*/}
              {/*</p>*/}
            </div>
          </div>
          <div className="w-full mt-10 mx-auto px-5 box-border lg:mt-[100px] lg:max-w-[1240px] lg:px-[20px]">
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
            <div className="w-full lg:max-w-[1280px] lg:px-10 mx-auto overflow-hidden">
              <Editor data={currentData?.content} />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-[60px] lg:mt-[120px]">
        {bannerData && <LineBanner data={bannerData} />}
      </div>
    </div>
  );
}

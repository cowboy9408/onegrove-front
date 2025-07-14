"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import Editor from "@/app/components/common/editor/editor";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { notFound } from "next/navigation";

import { useLocale, useTranslations } from "next-intl";
import useSWR from "swr";
import _axios from "@/app/lib/axios";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "../../style.scss";
import LineBanner from "@/app/components/common/LineBanner/page";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function StoriesDetail() {
  SwiperCore.use([Navigation, Scrollbar, Autoplay]);
  const { id } = useParams();
  const pathname = usePathname();
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [isMobile, setIsMobile] = useState(false);
  const [path, setPath] = useState("");
  const router = useRouter();

  // 하단 스토리지 리스트
  const { data: storiesRandomList } = useSWR(
    `/api/v1/stories/random?lang=${currentLocale}&id=${id}&rand=3`,
    fetcher,
  );

  // 공통 하단 배너
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0102?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  //detail
  const {
    data: storiesStoriesDetail,
    error,
    isLoading,
  } = useSWR(
    id ? `/api/v1/stories/detail/${id}?lang=${currentLocale}` : null,
    fetcher,
    {
      revalidateOnMount: true,
      onError: (err) => console.log("SWR Error:", err),
    },
  );

  useEffect(() => {
    console.log(pathname, "pathname");
    console.log(
      pathname.replace(/^\/[^/]+/, "").replace(/\/[^/]+$/, ""),
      "replace",
    );
    setPath(
      pathname
        ? pathname.replace(/^\/[^/]+/, "").replace(/\/[^/]+$/, "")
        : "whatson/stories/",
    );
  }, [pathname, currentLocale]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 960px)");
    setIsMobile(mediaQuery.matches);
    const handleResize = () => {
      setIsMobile(mediaQuery.matches);
    };
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  useEffect(() => {
    if (storiesStoriesDetail) {
      console.log("상세 불러오기:", storiesStoriesDetail);
    }
    if (storiesStoriesDetail === null || storiesStoriesDetail?.length === 0) {
      alert(
        currentLocale === "en"
          ? "The page you are looking for does not exist."
          : "페이지가 존재하지 않습니다.",
      );

      router.push(`/whatson/stories`);
    }
  }, [storiesStoriesDetail, pathname, currentLocale, path]);

  return (
    <div className="detail-wrap min-h-[100vh] overflow-hidden">
      <div className=" inside-detail">
        <div className="h-full relative lg:w-full lg:max-w-[900px] lg:mx-auto">
          <div className=" w-full box-border">
            <h3 className="text-themeGray66 text-f16 font-semibold lg:text-f20">
              {storiesStoriesDetail?.category}
            </h3>
            <h1 className="mt-3 text-f28 font-bold text-black break-words break-keep lg:mt-1 lg:text-f40">
              {storiesStoriesDetail?.title}
            </h1>
            <p className="mt-2 text-f14 text-themeGray66 font-normal lg:mt-1 lg:text-f16 opacity-80">
              {storiesStoriesDetail?.startDt}
            </p>
          </div>
        </div>

        {/* 공통 : 로고 100% 이미지 상단*/}
        {storiesStoriesDetail?.patternTopPc?.path && (
          <div
            className={`w-[calc(100%+40px)] mt-[40px]  -mx-5 box-border bg-center bg-no-repeat bg-size-[100%_auto] lg:mt-[60px] lg:bg-size-[100%_123px]`}
            style={{
              backgroundImage: isMobile
                ? ``
                : `url(${storiesStoriesDetail?.patternTopPc?.path})`,
              backgroundSize: isMobile ? "100% 61px" : "100% 86px",
            }}
          >
            <div className="block mx-auto max-w-[1920px] w-full h-[61px] lg:w-auto lg:h-[86px] overflow-hidden ">
              <Image
                src={
                  isMobile
                    ? storiesStoriesDetail?.patternTopMo?.path
                    : storiesStoriesDetail?.patternTopPc?.path
                }
                alt={"img"}
                width={isMobile ? 360 : 1920}
                height={isMobile ? 61 : 86}
                unoptimized
                className="block mx-auto w-[1920px] h-full lg:w-full lg:h-[86px]"
              />
            </div>
          </div>
        )}

        {/* 공통 : 스와이프 이전 영역 하단 스와이퍼 없는 경우 컨텐츠는 1개 */}
        <div className="w-full mx-auto mt-[60px] box-border max-w-[1200px] lg:mt-[80px]">
          <Editor data={storiesStoriesDetail?.content} />
        </div>

        {/*스와이퍼 영역*/}
        {storiesStoriesDetail?.storiesImgList?.length > 0 && (
          <div className="w-full mt-[60px] lg:max-w-full lg:mt-[80px] lg:mx-auto lg:px-20">
            {/* 슬라이드 영역 */}
            <Swiper
              loop={false}
              spaceBetween={8}
              slidesPerView={"auto"}
              navigation={true}
              speed={600}
              breakpoints={{
                959: {
                  spaceBetween: 30,
                },
              }}
            >
              {storiesStoriesDetail?.storiesImgList?.map((sl, index) => (
                <SwiperSlide key={index} className="!w-[280px] lg:!w-[836px]">
                  <div className="overflow-hidden">
                    <Image
                      src={sl?.swipeImg?.path}
                      width={836}
                      height={418}
                      className="w-[280px] lg:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                      alt={sl?.caption || "img"}
                    />
                  </div>
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {sl?.caption}
                  </p>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}

        {/* 스와이프 이후 컨텐츠 */}
        {storiesStoriesDetail?.addContent && (
          <div className="w-full mx-auto mt-[60px] box-border max-w-[1200px] lg:mt-[80px]">
            <Editor data={storiesStoriesDetail?.addContent} />
          </div>
        )}

        {/* 공통 : 로고 100% 이미지 하단*/}
        {storiesStoriesDetail?.patternBottomPc?.path && (
          <div
            className={`mt-[60px] w-[calc(100%+40px)] -mx-5 lg:mt-[80px] box-border bg-center bg-no-repeat bg-size-[100%_auto] lg:bg-size-[100%_123px]`}
            style={{
              backgroundImage: isMobile
                ? ``
                : `url(${storiesStoriesDetail?.patternBottomPc?.path})`,
              backgroundSize: isMobile ? "100% 61px" : "100% 86px",
            }}
          >
            <div className="block mx-auto max-w-[1920px] w-full h-[61px] lg:w-auto lg:h-[86px] overflow-hidden ">
              <Image
                src={
                  isMobile
                    ? storiesStoriesDetail?.patternBottomMo?.path
                    : storiesStoriesDetail?.patternBottomPc?.path
                }
                alt={"img"}
                width={isMobile ? 360 : 1920}
                height={isMobile ? 61 : 86}
                className="block mx-auto max-w-[1920px] w-full h-[61px] lg:w-full lg:h-[86px]"
              />
            </div>
          </div>
        )}
      </div>

      {/*공통 하단 이벤트 리스트 */}
      <BottomList
        path={path}
        data={storiesRandomList}
        title={dict(`whatsOnSubMain.stories.detail.bottomList.title`)}
        subtitle={dict(`whatsOnSubMain.stories.detail.bottomList.subTitle`)}
        maxLength={3}
      />

      <div className="mt-[60px] xl:mt-[120px]">
        <LineBanner data={banner} />
      </div>
    </div>
  );
}

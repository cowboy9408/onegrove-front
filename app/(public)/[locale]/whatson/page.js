"use client";

import { notFound, usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import useSWR from "swr";
import _axios from "@/app/lib/axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import ListCol3 from "@/app/components/common/ListCol3/page";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "./style.scss";
import { router } from "next/client";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);

export default function WhatsonPage({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [basePath, setBasePath] = useState(null);
  const [categoryList, setCategoryList] = useState([]);

  //list
  const {
    data: eventApiList = [],
    error,
    isLoading,
  } = useSWR(
    currentLocale ? `/api/v1/event-promotion?lang=${currentLocale}` : null,
    fetcher,
  );
  //category
  const { data: eventCategoryList } = useSWR(
    currentLocale ? `/api/v1/event-promotion/category` : null,
    fetcher,
  );

  SwiperCore.use([Navigation, Scrollbar, Autoplay]);

  useEffect(() => {
    if (pathname) {
      const desiredPath = pathname.match(/\/[^/]+$/);
      if (desiredPath) {
        setBasePath(desiredPath[0]);
      } else {
        setBasePath(pathname);
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (eventCategoryList) {
      const newCate = eventCategoryList?.map((item) => ({
        code: item?.code,
        value: item?.value,
        active: false,
      }));
      console.log(newCate, "new cate");
      setCategoryList([{ code: "", value: "All", active: true }, ...newCate]);
    }
  }, [eventCategoryList]);

  const tabClickHandler = (item, index) => {
    setCategoryList((prevList) =>
      prevList.map((it, i) => {
        return {
          ...it,
          active: i === index,
        };
      }),
    );
    router.push(
      `?lang=${currentLocale}&currentPageNo=${1}&category=${item?.code}`,
      { scroll: false },
    );
  };

  const whatsonData = {
    mainImg: {
      src: "/images/whatson/kv.png",
      alt: dict("whatsOnSubMain.title"),
      title: dict("whatsOnSubMain.title"),
      subtitle: <>{dict("whatsOnSubMain.subtitle")}</>,
    },

    swiperData: [
      {
        id: "city",
        subTitle: <>{dict("whatsOnSubMain.swiperData.3.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.3.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.3.description")}</>,
        img: "/images/whatson/swiper-img-city.png",
        url: "/whatson/details/3",
      },
      {
        id: "magoc",
        subTitle: <>{dict("whatsOnSubMain.swiperData.2.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.2.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.2.description")}</>,
        img: "/images/whatson/swiper-img-magoc.png",
        url: "/whatson/details/2",
      },
      {
        id: "vips",
        subTitle: <>{dict("whatsOnSubMain.swiperData.4.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.4.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.4.description")}</>,
        img: "/images/whatson/swiper-img-vips.png",
        url: "/whatson/details/4",
      },
      {
        id: "kyobo",
        subTitle: <>{dict("whatsOnSubMain.swiperData.1.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.1.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.1.description")}</>,
        img: "/images/whatson/swiper-img-kyobo.png",
        url: "/whatson/details/1",
      },
      {
        id: "loungex",
        subTitle: <>{dict("whatsOnSubMain.swiperData.5.subTitle")}</>,
        title: <>{dict("whatsOnSubMain.swiperData.5.title")}</>,
        description: <>{dict("whatsOnSubMain.swiperData.5.description")}</>,
        img: "/images/whatson/swiper-img-loungex.png",
        url: "/whatson/details/5",
      },
    ],
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("whatsOnSubMain.lineBanner.title"),
      title: dict("whatsOnSubMain.lineBanner.title"),
      desc: dict("whatsOnSubMain.lineBanner.desc"),
      url: "/about",
    },
  };

  if (error) return notFound();
  if (isLoading) return <>loading</>;

  return (
    <div className="mx-auto whatson-inside">
      <KeyVisual data={whatsonData} />
      <div className="content-wrap">
        {/*추후 스와이퍼 영역*/}
        <div className="w-full pt-[60px] mx-auto px-5 box-border lg:max-w-[1200px] lg:px-10 lg:pt-[160px] verflow-hidden ">
          <Swiper
            slidesPerView={1}
            navigation={true} // prev, next button
            spaceBetween={8}
            speed={600}
            autoHeight={true}
          >
            {whatsonData?.swiperData?.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="w-full flex justify-center flex-wrap gap-y-8 lg:items-center lg:gap-x-[50px] lg:gap-y-0">
                  <div className="flex-auto aspect-[727/502] overflow-hidden lg:flex-[0_1_65.125%]">
                    <Image
                      src={slide?.img}
                      alt={"swiperImg"}
                      width={727}
                      height={502}
                      unoptimized
                      className="object-cover w-full h-full "
                    />
                  </div>
                  <div className="flex-auto lg:pr-[40px] box-border lg:flex-1">
                    <p className="text-f12 text-themeGrey lg:text-f16 break-word font-medium">
                      {slide?.subTitle}
                    </p>
                    <h3 className="mt-[2px] text-f22 text-themeBlack break-word break-keep font-bold lg:mt-1 lg:text-f26 whitespace-pre-line">
                      {slide?.title}
                    </h3>
                    <p className="mt-4 text-f14 leading-[150%] text-themeBlack font-normal lg:mt-6 lg:text-f16 break-keep break-words line-clamp-[5] lg:line-clamp-[7]">
                      {slide?.description}
                    </p>
                    <Link
                      href={slide?.url}
                      className="block mt-6 button-basic bg-themeWhite lg:mt-12"
                    >
                      <span className="txt text-themeBlack ">Read More</span>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full mt-[60px] px-5 mx-auto lg:max-w-[1760px] lg:mt-[120px] box-border overflow-hidden">
          <h3 className="text-f20 lg:text-f32 font-chap font-normal text-center text-themeBlack">
            {dict(`bottomList.listData.listTitle`)}
          </h3>
          <p className="mt-1 text-center text-themeBlack lg:text-f18 font-medium">
            {dict(`bottomList.listData.listSubTitle`)}
          </p>
          <div
            className="flex items-center justify-start sm:justify-center gap-2.5 w-[calc(100%+40px)] -mx-5 px-5 mt-[18px] overflow-x-auto lg:gap-4 lg:mt-5 scrollbar-none lg:px-5 "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {categoryList?.map((item, index) => (
              <button
                className={`w-fit flex items-center justify-center ${item?.active ? "bg-themeBlack  text-white border-none font-bold " : ""}  h-[30px] p-[6px_12px] border rounded border-themeBlack box-border  text-f12 text-themeBlack lg:h-[37px] lg:p-[8px_16px] lg:text-f14`}
                key={index}
                onClick={(e) => {
                  console.log(item, index, e);
                  tabClickHandler(item, index);
                }}
              >
                <span
                  className={`whitespace-nowrap ${item?.active ? "font-bold text-white" : "font-medium"}`}
                >
                  {item.value}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-[40px] mx-auto lg:mt-[56px] overflow-hidden max-w-[1280px] lg:px-10 box-border">
            <ListCol3 data={eventApiList} path={basePath} />
          </div>
        </div>

        <div className="mt-[60px] lg:mt-[120px]">
          <LineBanner
            data={whatsonData?.lineBanner}
            large={whatsonData?.lineBanner?.large}
          />
        </div>
      </div>
    </div>
  );
}

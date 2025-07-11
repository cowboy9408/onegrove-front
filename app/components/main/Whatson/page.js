"use client";

import Image from "next/image";
import React, { useLayoutEffect, useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/routing";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Grid,
  Navigation,
  Scrollbar,
  Autoplay,
  EffectCreative,
} from "swiper/modules";

import ScrollTrigger from "gsap/dist/ScrollTrigger";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/effect-creative";
import "./style.scss";

export default function WhatsOn({ data, listdata }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperList, setSwiperList] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (listdata && listdata.length > 0) {
      let newList = [];
      for (let i = 0; i < listdata.length; i += 2) {
        newList.push(listdata?.slice(i, i + 2));
      }
      console.log(newList, "2개씩 슬라이드 됨?");
      setSwiperList(newList);
      setIsReady(true);
    } else {
      setSwiperList([]);
      setIsReady(false);
    }
  }, [listdata]);

  if (!data || !listdata) return <div></div>;

  return (
    <div>
      <div className="whatson relative pt-[60px] px-[20px] lg:pt-[120px] lg:px-[30px] mx-auto max-w-[1260px]">
        <div className="lg:hidden block mb-[24px]">
          <Link
            href={"/whatson"}
            className="block overflow-hidden w-full aspect-square group max-h-[320px] sm:max-h-[640px] "
          >
            <Image
              src={data?.file?.path}
              alt={data?.subTitle || ""}
              width={978}
              height={978}
              className="group w-full h-auto scale-100 group-hover:scale-110 transition duration-500 ease-out max-h-[320px] sm:max-h-[640px]  object-cover"
            />
          </Link>
        </div>

        <h2 className="text-[1.75rem] lg:text-[2.75rem] font-chap font-normal">
          {"What's On"}
        </h2>
        <h3 className="text-f14 lg:text-f20 leading-[150%] font-medium mt-[4px] lg:mt-[8px] text-themeBlack whitespace-pre-line">
          {data?.subTitle}
        </h3>

        <div className="flex justify-between flex-col lg:flex-row mt-[60px] lg:mt-[40px] gap-[24px] lg:gap-[30px]">
          <div className="lg:w-[56.8%] lg:pt-0 lg:block hidden">
            <Link
              href={"/whatson"}
              className="block overflow-hidden w-full aspect-square group max-h-[320px] sm:max-h-[640px] "
            >
              <Image
                src={data?.file?.path}
                alt={data?.subTitle || ""}
                width={978}
                height={978}
                className="group w-full h-auto scale-100 group-hover:scale-110 transition duration-500 ease-out max-h-[320px] sm:max-h-[640px]  object-cover"
              />
            </Link>
          </div>
          <div className="relative lg:w-[40%] lg:overflow-hidden">
            <div className="relative swiper-container lg:max-h-fit h-full">
              {isReady && swiperList.length > 0 && (
                <Swiper
                  key={swiperList.length} // 데이터 변경시 Swiper 재초기화
                  loop={swiperList.length > 1} // 슬라이드가 1개 이하일 때 loop 비활성화
                  effect={"creative"}
                  spaceBetween={36}
                  slidesPerView={1}
                  // grid={{
                  //   rows: 5,
                  // }}
                  navigation={false}
                  autoplay={
                    swiperList.length > 1
                      ? {
                          delay: 3600,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                        }
                      : false
                  }
                  modules={[Grid, EffectCreative, Autoplay]}
                  creativeEffect={{
                    prev: {
                      origin: "left center",
                      translate: [0, 0, -1],
                      opacity: 0,
                    },
                    next: {
                      origin: "left center",
                      translate: [0, 0, 0],
                      opacity: 0,
                    },
                  }}
                  breakpoints={{
                    1280: {
                      slidesPerView: 1,
                    },
                  }}
                  className="max-h-fit"
                >
                  {swiperList.map((slides, index) => (
                    <SwiperSlide key={`slide-${index}`} className="bg-white">
                      <div className="flex flex-col lg:gap-9 gap-8">
                        {slides.map((sl, i) => (
                          <div key={`${sl.contentId}-${i}`}>
                            <Link
                              href={`/whatson/${
                                sl?.contentCategoryCode === "ma0102"
                                  ? "stories/"
                                  : sl?.contentCategoryCode === "ma0103"
                                    ? "pressmedia/"
                                    : ""
                              }${sl.contentId}`}
                            >
                              <div className="imagebox overflow-hidden max-h-[125px] sm:max-h-[250px]">
                                <Image
                                  src={sl?.file?.path}
                                  width={701}
                                  height={274}
                                  alt={sl?.contentTitle}
                                  className="w-full h-auto scale-100 hover:scale-[115%] transition-all duration-500 ease-out max-h-[125px] sm:max-h-[250px] object-cover lg:h-[184px]"
                                />
                              </div>
                              <div className="inline-block mt-[20px] xl:mt-[20px] bg-[#E6E2E1] text-themeGrey text-f12 xl:text-f12 font-medium py-[2px] px-[6px] xl:py-[3px] xl:px-[7px]">
                                {sl?.contentCategoryCode === "ma0101"
                                  ? "Event & Promotion"
                                  : sl?.contentCategoryCode === "ma0102"
                                    ? "Stories of One Grove"
                                    : sl?.contentCategoryCode === "ma0103"
                                      ? "Press & Media"
                                      : ""}
                              </div>
                              <div className="mt-[8px] text-themeBlack font-semibold text-f18 xl:text-f20 leading-[150%] line-clamp-2 break-keep">
                                {sl.contentTitle || ""}
                              </div>
                              {sl?.contentCategoryCode === "ma0101" && (
                                <div className="mt-[2px] text-themeGray82 text-f14 xl:text-f16 leading-[150%] line-clamp-2 break-keep">
                                  {sl.startDt.slice(0, 10)} ~
                                  {sl.endDt ? (
                                    <>{sl.endDt.slice(0, 10)}</>
                                  ) : (
                                    <></>
                                  )}
                                </div>
                              )}
                              {sl?.contentCategoryCode === "ma0102" && (
                                <div className="mt-[2px] text-themeGray82 text-f14 xl:text-f16 leading-[150%] line-clamp-2 break-keep">
                                  {sl.description}
                                </div>
                              )}
                              {sl?.contentCategoryCode === "ma0103" && (
                                <div className="mt-[2px] text-themeGray82 text-f14 xl:text-f16 leading-[150%] line-clamp-2 break-keep">
                                  {sl.publishDt}
                                </div>
                              )}
                            </Link>
                          </div>
                        ))}
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

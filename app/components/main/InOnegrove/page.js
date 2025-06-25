"use client";

import Image from "next/image";
import React, { useLayoutEffect, useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/routing";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "./style.scss";

// gsap.registerPlugin(ScrollTrigger);

export default function InOnegrove({ data }) {
  SwiperCore.use([Navigation, Scrollbar, Autoplay]);

  const container = useRef();
  const textbox = useRef();
  const textbox2 = useRef();

  return (
    <div
      ref={container}
      className={`${data?.brandList.length <= 0 ? "hidden" : ""}`}
    >
      <div className="inonegrove relative pt-[60px] pb-[60px] xl:px-[30px] xl:pt-[120px] xl:pb-[150px] mx-auto max-w-[1260px]">
        <h2 className="text-f24 xl:text-f32 leading-[120%] text-themeBlack font-normal font-chap text-center px-[20px]">
          {data?.subTitle1}
        </h2>
        <h3 className="text-f14 xl:text-f20 text-themeBlack font-medium mt-0 text-center px-[20px] leading-[150%]">
          {data?.subTitle2}
        </h3>
        <div className="relative mt-[32px] ml-[20px] xl:mt-[40px] xl:ml-0">
          <Swiper
            loop={true} // 슬라이드 루프
            spaceBetween={16} // 슬라이스 사이 간격
            slidesPerView={"auto"}
            navigation={true} // prev, next button
            // navigation={{
            //   prevEl: "button1",
            //   nextEl: "button2",
            // }}
            speed={600}
            // autoplay={{
            //   delay: 2500,
            //   disableOnInteraction: true, // 사용자 상호작용시 슬라이더 일시 정지 비활성
            // }}
            breakpoints={{
              1280: {
                slidesPerView: 3, //브라우저가 1024보다 클 때
                spaceBetween: 24,
              },
            }}
          >
            {data?.brandList.map((slide, index) => (
              <div key={"slidelist" + index}>
                {slide?.thumbPath && (
                  <SwiperSlide className="overflow-hidden min-w-[210px] max-w-[60%] xl:w-[384px]">
                    <Link href={`/lifestyle/${slide.brandId}`}>
                      <div className="overflow-hidden">
                        <Image
                          src={slide?.thumbPath}
                          width={384}
                          height={440}
                          className="min-w-[210px] max-w-full xl:w-[384px] h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                          alt={""}
                        />
                      </div>
                      <div className="mt-[16px] xl:mt-[20px] w-[210px] xl:w-full text-themeBlack font-semibold text-f18 xl:text-f22">
                        {slide.name}
                      </div>
                      <div className="mt-[4px] xl:mt-[2px] min-w-[210px] xl:w-full text-themeGray82 text-f12 xl:text-f18 leading-[150%] break-keep">
                        {slide.thumbText}
                      </div>
                    </Link>
                  </SwiperSlide>
                )}
              </div>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

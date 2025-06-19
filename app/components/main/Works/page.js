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

export default function Works({ data }) {
  SwiperCore.use([Navigation, Scrollbar, Autoplay]);

  //console.log(data);
  const container = useRef();
  const textbox = useRef();
  const textbox2 = useRef();

  return (
    <div ref={container}>
      <div className="works relative py-[60px] xl:pt-[90px] xl:pb-[140px] text-center overflow-hidden">
        <h2 className="text-f24 xl:text-f44 !font-normal text-center xl:max-w-[1200px] xl:mx-auto leading-[150%] xl:leading-[120%]">
          {data?.subTitle1}
        </h2>
        <h3 className="text-f14 xl:text-f20 text-themeWhite font-medium text-center px-[20px] xl:max-w-[1200px] xl:mx-auto leading-[150%]">
          {data?.subTitle2}
        </h3>

        {/* <button
          className="button-basic bg-themeWhite mt-[20px] xl:mt-12 mx-auto relative border-0 outline-0 overflow-hidden txt text-themeBlack !pt-0 !pb-[4px] ease-in-out duration-100 transition
          before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeBlack before:z-0
          hover:text-themeWhite hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all
        "
        >
          <span className="txt relative z-1">Read more</span>
        </button> */}
        <div className="mt-[32px] xl:mt-[60px]">
          <Swiper
            loop={true} // 슬라이드 루프
            spaceBetween={8} // 슬라이스 사이 간격
            slidesPerView={"auto"}
            centeredSlides={true}
            navigation={true} // prev, next button
            // loopFillGroupWithBlank={true}
            // navigation={{
            //   prevEl: "button1",
            //   nextEl: "button2",
            // }}
            speed={600}
            grabCursor={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false, // 사용자 상호작용시 슬라이더 일시 정지 비활성
            }}
            breakpoints={{
              1024: {
                slidesPerView: "auto", //브라우저가 1024보다 클 때
                spaceBetween: 16,
                centeredSlides: true,
                loopAdditionalSlides: 5,
              },
            }}
          >
            {data?.workImgList?.map((slide) => (
              <SwiperSlide
                key={slide.id}
                className="min-w-[210px] max-w-[80%] xl:max-w-[600px]"
              >
                <div className="overflow-hidden">
                  <Image
                    src={slide?.file?.path}
                    width={600}
                    height={400}
                    className="min-w-[210px] xl:max-w-[600px] w-full h-auto scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                    alt={slide?.file?.originalName}
                  />
                </div>
              </SwiperSlide>
            ))}
            {data?.workImgList?.map((slide) => (
              <SwiperSlide
                key={slide.id}
                className="min-w-[210px] max-w-[80%] xl:max-w-[600px]"
              >
                <div className="overflow-hidden">
                  <Image
                    src={slide?.file?.path}
                    width={600}
                    height={400}
                    className="min-w-[210px] xl:max-w-[600px] w-full h-auto scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                    alt={slide?.file?.originalName}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

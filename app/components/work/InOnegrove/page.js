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

import SwiperCore from "swiper";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/effect-creative";
import "./style.scss";
import { useTranslations } from "next-intl";

// gsap.registerPlugin(ScrollTrigger);

export default function InOnegrove({ data }) {
  const dict = useTranslations();
  const [activeIndex, setActiveIndex] = useState(0);

  SwiperCore.use([Navigation, Scrollbar, Autoplay, EffectCreative]);

  const container = useRef();
  console.log(data);
  return (
    <div ref={container}>
      <div className="worklist relative pt-[60px] pb-[80px] px-[20px] lg:py-[150px] lg:px-0">
        <div className="flex justify-between flex-col lg:flex-row gap-[24px] lg:gap-0 lg:px-[30px] lg:max-w-[1260px] lg:mx-auto">
          <div className="relative overflow-hidden swiper-container h-full w-full">
            <Swiper
              // loop={true} // 슬라이드 루프
              effect={"creative"}
              spaceBetween={0} // 슬라이스 사이 간격
              slidesPerView={1}
              navigation={true} // prev, next button
              // navigation={{
              //   prevEl: "button1",
              //   nextEl: "button2",
              // }}
              autoplay={{
                delay: 3500,
                disableOnInteraction: true, // 사용자 상호작용시 슬라이더 일시 정지 비활성
              }}
              onSlideChange={(e) => setActiveIndex(e.activeIndex)}
              //onSwiper={(swiper) => console.log(swiper)}
              speed={1300}
              modules={[Grid, EffectCreative]}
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
            >
              {data?.map((slide, index) => (
                <SwiperSlide
                  key={slide.sort}
                  className={`bg-white ${activeIndex === parseInt(index / 2) ? "" : ""}`}
                >
                  <div className="flex justify-between flex-col-reverse lg:flex-row gap-[32px] lg:gap-0">
                    <div className="flex flex-col lg:w-[50%] justify-center items-center">
                      <div className="font-chap text-themeBlack font-normal text-f24 lg:text-f32">
                        {slide.title}
                      </div>
                      <div className="mt-0 lg:mt-[4px] text-themeBlack font-medium text-f16 lg:text-f20 leading-[150%] text-center">
                        {slide.subTitle}
                      </div>
                      {/*        <Link*/}
                      {/*          href="whatson/"*/}
                      {/*          className="button-basic group bg-themeBlack  relative lg:mt-6 mt-4 border-0 outline-0 overflow-hidden txt text-themeWhite !pt-0 !pb-[4px] ease-in-out duration-100 transition*/}
                      {/*before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeWhite before:z-0 text-center !min-w-0*/}
                      {/*hover:text-themeBlack hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all"*/}
                      {/*          onClick={(e) => {*/}
                      {/*            e.preventDefault();*/}
                      {/*          }}*/}
                      {/*        >*/}
                      {/*          <span className="txt">Read More</span>*/}
                      {/*        </Link>*/}
                    </div>
                    <div className="imagebox overflow-hidden lg:w-[50%] h-[360px] sm:h-[720px] ">
                      <Image
                        src={slide?.pcImg?.path}
                        width={701}
                        height={253}
                        alt={""}
                        className="w-full h-full object-cover scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}

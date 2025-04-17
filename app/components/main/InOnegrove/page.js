"use client";

import Image from "next/image";
import React, { useLayoutEffect, useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/routing"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Navigation, Scrollbar, Autoplay } from 'swiper/modules';
import SwiperCore from 'swiper';
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import "./style.scss";

// gsap.registerPlugin(ScrollTrigger);

export default function InOnegrove({ data }) {
  SwiperCore.use([Navigation, Scrollbar, Autoplay]);

  const container = useRef();
  const textbox = useRef();
  const textbox2 = useRef();

  return (
    <div ref={container}>
      <div className="inonegrove relative pt-[60px] pb-[60px] xl:px-[100px] xl:pt-[140px] xl:pb-[180px] mx-auto max-w-[1920px]">
        <h2 className="text-body3 xl:text-h3 text-themeBlack font-normal font-chap text-center px-[20px]" ref={textbox}>{data?.inOnegrove?.title}</h2>
        <h3 className="text-body5 xl:text-[1.75rem] text-themeGrey xl:font-semibold mt-[12px] text-center px-[20px]" ref={textbox2}>{data?.inOnegrove?.subtitle}</h3>
        <div className="mt-0 ml-[20px] xl:mt-[-54px] xl:ml-0">
          <Swiper
            // loop={true} // 슬라이드 루프
            spaceBetween={16} // 슬라이스 사이 간격
            slidesPerView={'auto'}
            navigation={false} // prev, next button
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
              1024: {
                slidesPerView: 3,  //브라우저가 1024보다 클 때
                spaceBetween: 16
              },
            }}
          >
            
            {data?.inOnegrove?.slideData.map((slide) => (
              <SwiperSlide key={slide.id}>
                <Link href={slide.link}>
                  <div className="overflow-hidden">
                    <Image
                      src={slide?.img}
                      width={701}
                      height={253}
                      className="w-[210px] xl:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                      alt={""}
                    />
                  </div>
                  <div className="mt-[16px] xl:mt-[32px] w-[210px] xl:w-full text-themeBlack font-bold text-[18px] xl:text-[32px]">{slide.title}</div>
                  <div className="mt-[4px] xl:mt-[5px] w-[210px] xl:w-full text-themeGray82 text-[16px] xl:text-[26px] leading-[150%] break-keep">{slide.text}</div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

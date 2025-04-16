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
  const imageBox = useRef();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: () => `+=${container.current.scrollHeight / 2}`,
          // pin: true,
          scrub: 0.1,
          // markers: true,
          // pinType: "fixed",
          // stagger: {
          //   each: 0.02,
          //   from: 'random'
          // },
          // pinSpacing: true,
          // snap: {
          //   duration: 0.3,
          //   ease: "power1.out",
          // },
          // anticipatePin: 1,
        },
      });

      const boxes = gsap.utils.toArray('.textboxes li img');
      
      gsap.to(imageBox.current, { opacity: 1, scale: 1, duration: 11.5, ease: 'power3.out'})
      gsap.to(textbox.current, { opacity: 1, scale: 1, duration: 1.3, delay: 0.3, ease: 'power1.inOut'})
      gsap.to(textbox.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.0, delay: 0.7, ease: 'power1.inOut'});
      timeline
        .from(boxes, { opacity: 1, y: 0, duration: 0.3, 
          ease: 'power3.inOut'})
        .from(textbox2.current, { opacity: 1, y: 0 }, "<")
        .to(
          boxes,
          { scale: 1.30, autoAlpha: 0, duration: 0.7, 
            stagger: {
              each: 0.07,
              from: 'random'
            }, delay: 0 },
        )
        .to(
          textbox2.current,
          { duration: 0.6, y: '-100%',delay: 0.6 },
          "<"
        )
        .to(
          textbox2.current,
          { scale: 1, autoAlpha: 0, duration: 0.5 }
        );
    });
    return () => ctx.revert();
  }, []);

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

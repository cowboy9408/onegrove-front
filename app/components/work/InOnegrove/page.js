"use client";

import Image from "next/image";
import React, { useLayoutEffect, useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/routing"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Navigation, Scrollbar, Autoplay, EffectCreative } from 'swiper/modules';

import SwiperCore from 'swiper';
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import "swiper/css/effect-creative"
import "./style.scss";


// gsap.registerPlugin(ScrollTrigger);

export default function WhatsOn({ data }) {
  const [activeIndex, setActiveIndex] = useState(0);

  SwiperCore.use([Navigation, Scrollbar, Autoplay, EffectCreative]);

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
      <div className="worklist relative pt-[80px] px-[20px] xl:py-[120px] xl:px-[112px]">
        <div className="flex justify-between flex-col xl:flex-row gap-[24px] xl:gap-0">
          <div className="relative overflow-hidden swiper-container h-full">
            <Swiper
              // loop={true} // 슬라이드 루프
              effect={'creative'}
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
              onSwiper={(swiper) => console.log(swiper)}
              
              modules={[Grid, EffectCreative]}
              creativeEffect={{
                "prev": {
                  "origin": "left center",
                  "translate": [0, 0, -1],
                  "opacity": 0
                },
                "next": {
                  "origin": "left center",
                  "translate": [0, 0, 0],
                  "opacity": 0
                }
              }}
            >
              {data?.list?.slideData.map((slide, index) => (
                <SwiperSlide key={slide.id} className={`bg-white ${activeIndex === parseInt(index/2) ? '' : ''}`}>
                  <div className="flex justify-between flex-col-reverse xl:flex-row gap-[32px] xl:gap-0">
                    <div className="flex flex-col xl:w-[50%] justify-center items-center">
                      <div className="font-chap text-themeBlack font-normal text-[20px] xl:text-[44px]">{slide.title}</div>
                      <div className="mt-[4px] xl:mt-[5px] text-themeGray82 font-mediumtext-[16px] xl:text-[32px] leading-[150%] text-center">{slide.text}</div>
                    </div>
                    <div className="imagebox overflow-hidden xl:w-[50%]">
                      <Image
                        src={slide?.img}
                        width={701}
                        height={253}
                        alt={""}
                        className="w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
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

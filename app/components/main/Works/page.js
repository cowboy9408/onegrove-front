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

  //console.log(data);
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

      const boxes = gsap.utils.toArray(".textboxes li img");

      gsap.to(imageBox.current, {
        opacity: 1,
        scale: 1,
        duration: 11.5,
        ease: "power3.out",
      });
      gsap.to(textbox.current, {
        opacity: 1,
        scale: 1,
        duration: 1.3,
        delay: 0.3,
        ease: "power1.inOut",
      });
      gsap.to(textbox.current, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.0,
        delay: 0.7,
        ease: "power1.inOut",
      });
      timeline
        .from(boxes, { opacity: 1, y: 0, duration: 0.3, ease: "power3.inOut" })
        .from(textbox2.current, { opacity: 1, y: 0 }, "<")
        .to(boxes, {
          scale: 1.3,
          autoAlpha: 0,
          duration: 0.7,
          stagger: {
            each: 0.07,
            from: "random",
          },
          delay: 0,
        })
        .to(textbox2.current, { duration: 0.6, y: 0, delay: 0.6 }, "<")
        .to(textbox2.current, { scale: 1, autoAlpha: 0, duration: 0.5 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container}>
      <div className="works relative py-[60px] xl:pt-[100px] xl:pb-[120px] text-center overflow-hidden">
        <h2
          className="text-title2 xl:text-h2 !font-normal text-center xl:px-[100px]"
          ref={textbox}
        >
          {data?.works?.title}
        </h2>
        <h3
          className="text-body3 xl:text-body1 text-themeWhite xl:!font-normal mt-[12px] xl:mt-0 text-center px-[20px] xl:px-[100px]"
          ref={textbox2}
        >
          {data?.works?.subtitle}
        </h3>

        {/* <button
          className="button-basic bg-themeWhite mt-[20px] xl:mt-12 mx-auto relative border-0 outline-0 overflow-hidden txt text-themeBlack !pt-0 !pb-[4px] ease-in-out duration-100 transition
          before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeBlack before:z-0
          hover:text-themeWhite hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all
        "
        >
          <span className="txt relative z-1">Read more</span>
        </button> */}
        <div className="mt-[32px] xl:mt-[80px]">
          <Swiper
            loop={true} // 슬라이드 루프
            spaceBetween={8} // 슬라이스 사이 간격
            slidesPerView={"auto"}
            centeredSlides={true}
            navigation={true} // prev, next button
            // navigation={{
            //   prevEl: "button1",
            //   nextEl: "button2",
            // }}
            speed={600}
            autoplay={{
              delay: 2500,
              disableOnInteraction: true, // 사용자 상호작용시 슬라이더 일시 정지 비활성
            }}
            breakpoints={{
              1024: {
                slidesPerView: 3, //브라우저가 1024보다 클 때
                spaceBetween: 16,
                centeredSlides: false
              },
            }}
          >
            {data?.works?.slideData.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="overflow-hidden">
                  <Image
                    src={slide?.img}
                    width={720}
                    height={480}
                    className="w-[210px] xl:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                    alt={""}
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

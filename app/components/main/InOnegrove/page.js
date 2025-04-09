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
        .to(textbox2.current, { duration: 0.6, y: "-100%", delay: 0.6 }, "<")
        .to(textbox2.current, { scale: 1, autoAlpha: 0, duration: 0.5 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container}>
      <div className="inonegrove">
        <h2 className="title1 !font-normal text-center" ref={textbox}>
          {data?.inOnegrove?.title}
        </h2>
        <h3
          className="body1 !font-semibold mt-[12px] text-center"
          ref={textbox2}
        >
          {data?.inOnegrove?.subtitle}
        </h3>
        <div className="grid grid-cols-3 mt-[40px] gap-[32px]">
          {data?.inOnegrove?.slideData.map((slide) => (
            <div key={slide.id}>
              <div className="overflow-hidden">
                <Image
                  src={slide?.img}
                  width={701}
                  height={253}
                  className="w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                  alt={""}
                />
              </div>
              <div className="mt-[8px] text-themeBlack font-bold text-[32px]">
                {slide.title}
              </div>
              <div className="mt-[5px] text-themeGray82 text-[26px] leading-[150%]">
                {slide.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

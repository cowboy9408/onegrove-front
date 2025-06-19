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

// gsap.registerPlugin(ScrollTrigger);

export default function WhatsOn({ data, listdata }) {
  const [activeIndex, setActiveIndex] = useState(0);

  SwiperCore.use([Navigation, Scrollbar, Autoplay, EffectCreative]);

  const container = useRef();
  const whatsOnTitle = useRef();
  const whatsOnDescription = useRef();
  const imageBox = useRef();

  gsap.registerPlugin(ScrollTrigger);

  useLayoutEffect(() => {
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

      // const boxes = gsap.utils.toArray(".whatsOnTitlees li img");

      // gsap.to(imageBox.current, {
      //   opacity: 1,
      //   scale: 1,
      //   duration: 11.5,
      //   ease: "power3.out",
      // });
      gsap.to(whatsOnTitle.current, {
        opacity: 1,
        scale: 1,
        duration: 1.3,
        delay: 0.3,
        ease: "power1.inOut",
      });
      gsap.to(whatsOnTitle.current, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.0,
        delay: 0.7,
        ease: "power1.inOut",
      });
      // timeline
        // .from(boxes, { opacity: 1, y: 0, duration: 0.3, ease: "power3.inOut" })
        // .from(whatsOnDescription.current, { opacity: 1, y: 0 }, "<")
        // .to(boxes, {
        //   scale: 1.3,
        //   autoAlpha: 0,
        //   duration: 0.7,
        //   stagger: {
        //     each: 0.07,
        //     from: "random",
        //   },
        //   delay: 0,
        // })
        // .to(
        //   whatsOnDescription.current,
        //   { duration: 0.6, y: "-100%", delay: 0.6 },
        //   "<",
        // )
        // .to(whatsOnDescription.current, {
        //   scale: 1,
        //   autoAlpha: 0,
        //   duration: 0.5,
        // });
    });
    return () => ctx.revert();
  }, []);

  if (!data || !listdata) return <div></div>;
  return (
    <div ref={container}>
      <div className="whatson relative pt-[60px] px-[20px] xl:pt-[120px] xl:px-[30px] mx-auto max-w-[1260px]">
        <div className="xl:hidden block mb-[24px]">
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

        <h2 className="text-[1.75rem] xl:text-[2.75rem] font-chap font-normal">
          {'What’s On'}
        </h2>
        <h3
          className="text-f14 xl:text-f20 leading-[150%] font-medium mt-[4px] xl:mt-[8px] text-themeBlack whitespace-pre-line"
        >
          {data?.subTitle}
        </h3>

        <div className="flex justify-between flex-col xl:flex-row mt-[60px] xl:mt-[40px] gap-[24px] xl:gap-[30px]">
          <div className="xl:w-[56.8%] xl:pt-0 xl:block hidden">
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
          <div className="relative xl:w-[40%] xl:overflow-hidden">
            <div className="relative swiper-container h-full">
              <Swiper
                // loop={true} // 슬라이드 루프
                effect={"creative"}
                spaceBetween={0} // 슬라이스 사이 간격
                slidesPerView={1}
                grid={{
                  rows: 2,
                  // fill: "row"
                }}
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
                {listdata.map((slide, index) => (
                  <SwiperSlide
                    key={slide.id}
                    className={`bg-white ${activeIndex === parseInt(index / 2) ? "" : ""}`}
                  >
                    {(slide.contentId && slide.contentCategoryCode) ? (
                      <Link href={`/whatson/${slide?.contentCategoryCode === "ma0101" && ""}${slide?.contentCategoryCode === "ma0102" && "stories/"}${slide?.contentCategoryCode === "ma0103" && "pressmedia/"}${slide.contentId}`}>
                        <div className="imagebox overflow-hidden max-h-[125px] sm:max-h-[250px]">
                          <Image
                            src={slide?.file?.path}
                            width={701}
                            height={274}
                            alt={slide?.contentTitle}
                            className="w-full h-auto scale-100 hover:scale-[115%] transition-all duration-500 ease-out max-h-[125px] sm:max-h-[250px] object-cover"
                          />
                        </div>
                        <div className="inline-block mt-[20px] xl:mt-[20px] bg-[#E6E2E1] text-themeGrey text-f12 xl:text-f12 font-medium py-[2px] px-[6px] xl:py-[3px] xl:px-[7px]">
                          {slide?.contentCategoryCode === "ma0101" && "Event & Promotion"}
                          {slide?.contentCategoryCode === "ma0102" && "Stories of One Grove"}
                          {slide?.contentCategoryCode === "ma0103" && "Press & Media"}
                        </div>
                        <div className="mt-[8px] text-themeBlack font-semibold text-f18 xl:text-f20 leading-[150%] line-clamp-2 break-keep">
                          {slide.contentTitle || ""}
                        </div>
                        {slide.contentSubTitle && (
                          <div className="mt-[2px] text-themeGray82 text-f14 xl:text-f16 leading-[150%] line-clamp-2 break-keep">
                            {slide.contentSubTitle}
                          </div>
                        )}
                        
                      </Link>
                    ) : (
                      <div>
                        <div className="imagebox overflow-hidden">
                          <Image
                            src={slide?.img}
                            width={701}
                            height={274}
                            alt={""}
                            className="w-full h-auto scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                          />
                        </div>
                        <div className="inline-block mt-[20px] xl:mt-[20px] bg-[#E6E2E1] text-themeGrey text-f12 xl:text-f12 font-medium py-[2px] px-[6px] xl:py-[3px] xl:px-[7px]">
                          {slide.tag}
                        </div>
                        <div className="mt-[8px] text-themeBlack font-semibold text-f18 xl:text-f20 leading-[150%]">
                          {slide.title}
                        </div>
                        <div className="mt-[2px] text-themeGray82 text-f14 xl:text-f16 leading-[150%] line-clamp-2 break-keep">
                          {slide.text}
                        </div>
                      </div>
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

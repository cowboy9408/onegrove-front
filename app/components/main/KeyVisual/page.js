"use client";
import Image from "next/image";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
const base64 = "data:image/jpeg;base64,";
const blurImg =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mO88B8AAqUB0Y/H4mkAAAAASUVORK5CYII=";
import "./style.scss";

export default function KeyVisual({ data }) {
  const container = useRef();
  const textbox = useRef();
  const textbox2 = useRef();
  const textbox2in = useRef();
  const imageRefs = useRef([]); // array of image refs
  const imageItems = useRef([]);

  const keyvisuals = [
    {
      src: "/images/main/img_main_visual_1.png",
      moSrc: "/images/main/img_main_visual_m1.png",
      alt: "One Grove",
    },
    {
      src: "/images/main/img_main_visual_2.png",
      moSrc: "/images/main/img_main_visual_m2.png",
      alt: "One Grove",
    },
    {
      src: "/images/main/img_main_visual_3.png",
      moSrc: "/images/main/img_main_visual_m3.png",
      alt: "One Grove",
    },
    {
      src: "/images/main/img_main_visual_4.png",
      moSrc: "/images/main/img_main_visual_m4.png",
      alt: "One Grove",
    },
    {
      src: "/images/main/img_main_visual_5.png",
      moSrc: "/images/main/img_main_visual_m5.png",
      alt: "One Grove",
    },
  ];

  useLayoutEffect(() => {
    if (!data || data.length === 0) return;
    
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 텍스트 초기 상태 명시적 설정 (완전히 하얗게, 투명도 제거)
      if (textbox.current) {
        gsap.set(textbox.current, { autoAlpha: 1, y: 0 });
      }
      if (textbox2.current) {
        gsap.set(textbox2.current, { autoAlpha: 1, y: 0 });
      }
      
      // 첫 번째 이미지 컨테이너 초기 설정 (125%로 시작)
      if (imageItems.current[0]) {
        gsap.set(imageItems.current[0], { 
          scale: 1.15, 
          transformOrigin: "center center"
        });
      }
      
      const initialTl = gsap.timeline({
        defaults: { ease: "power2.out" },
      });
      
      if (imageItems.current[0]) {
        initialTl.to(imageItems.current[0], { 
          scale: 1, 
          duration: 9
        });
      }
      
      // fade in/out sequence
      const tl = gsap.timeline({
        repeat: -1,
        delay: 6, // 첫 번째 애니메이션 완료 후 시작
        defaults: { ease: "power2.inOut" },
      });

      if(data?.length > 1) {
        data.forEach((_, i) => {
          const nextIndex = i === (data?.length - 1) ? 0 : i + 1;
          
          // 다음 슬라이드 컨테이너를 125%로 미리 설정
          if (imageItems.current[nextIndex]) {
            gsap.set(imageItems.current[nextIndex], { scale: 1.25 });
          }
          
          tl
            .to(imageRefs.current[nextIndex], { opacity: 1, duration: 9 })
            .to(imageRefs.current[i], { opacity: 0, duration: 4 }, "<")
            .to(imageItems.current[nextIndex], { scale: 1, duration: 9 }, "<")
            .to(imageItems.current[i], { scale: 1.15, duration: 8, delay: 1  }, "<");
        });
      } else {
        keyvisuals.forEach((_, i) => {
          const nextIndex = i === 4 ? 0 : i + 1;
          
          // 다음 슬라이드 컨테이너를 125%로 미리 설정
          if (imageItems.current[nextIndex]) {
            gsap.set(imageItems.current[nextIndex], { scale: 1.25 });
          }
          
          tl
            .to(imageRefs.current[nextIndex], { opacity: 1, duration: 9 })
            .to(imageRefs.current[i], { opacity: 0, duration: 4 }, "<")
            .to(imageItems.current[nextIndex], { scale: 1, duration: 9 }, "<")
            .to(imageItems.current[i], { scale: 1.15, duration: 8, delay: 1 }, "<");
        });
      }
      

      // Optional: scroll-triggered text animation
      gsap
        .timeline({
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: () => `+=${container.current.scrollHeight / 2}`,
            pin: true,
            scrub: 0.3,
            onRefresh: () => {
              // 스크롤 리프레시시 텍스트 초기 상태 복원
              if (textbox.current) gsap.set(textbox.current, { autoAlpha: 1, y: 0 });
              if (textbox2.current) gsap.set(textbox2.current, { autoAlpha: 1, y: 0 });
            }
          },
        })
        .to(
          textbox.current,
          { y: "-120%", autoAlpha: 0, duration: 4.8, delay: 2.4 },
        )
        .to(
          textbox2.current,
          { y: "-280%", autoAlpha: 0, duration: 4.9, delay: 0.2 },
          "<",
        );
    });

    return () => ctx.revert();
  }, [data]);

  return (
    <div className="relative h-svh overflow-hidden z-[-1]">
      <div className="main-visual h-svh" ref={container}>

        {data?.length > 0 ? (
          <>
            {data?.map((item, index) => (
              <div
                className={`absolute flex flex-col items-center justify-center top-0 left-0 w-full h-full z-[-1] ${index === 0 ? "" : "opacity-0"}`}
                key={index}
                ref={(el) => (imageRefs.current[index] = el)}
              >
                <h1 className="relative z-[1]">
                  <div className="flex flex-row items-center textboxes font-chap font-bold text-[38px] lg:text-[52px] tracking-widest text-white opacity-100" ref={textbox}>
                    {item?.title ? (
                      <>{item?.title}</>
                    ) : (
                      <Image
                        src="/images/main/img_visual_logo.svg"
                        alt={"One Grove"}
                        width={366}
                        height={44}
                        className="w-[279px] lg:w-[366px] h-auto"
                      />
                    )}
                  </div>
                </h1>
                <h2 className="mt-0 lg:mt-0 mx-[20px] relative z-[1]" ref={textbox2}>
                  <div
                    className="text-f16 lg:text-f18 font-medium lg:font-normal text-white text-center opacity-80 whitespace-pre-line"
                    ref={textbox2in}
                    dangerouslySetInnerHTML={{__html: item?.subTitle}}
                  >
                </div>
              </h2>
              <div 
                className="absolute top-0 left-0 w-full h-full"
                ref={(el) => (imageItems.current[index] = el)}
              >
                <Image
                  src={item?.pcImg?.path}
                  alt={item?.pcImg?.originalName}
                  width={1920}
                  height={958}
                  placeholder="blur"
                  blurDataURL={base64 + blurImg}
                  className={`absolute top-0 left-0 hidden lg:block w-full h-full object-cover`}
                />
                <Image
                  src={item?.moImg?.path}
                  alt={item?.moImg?.originalName}
                  width={360}
                  height={800}
                  placeholder="blur"
                  blurDataURL={base64 + blurImg}
                  className={`absolute top-0 left-0 block lg:hidden w-full h-full object-cover`}
                />
              </div>
              </div>
            ))}
          </>
        ) : (
          <>
            <h1>
              <div className="flex flex-row items-center textboxes opacity-100" ref={textbox}>
                <Image
                  src="/images/main/img_visual_logo.svg"
                  alt={"One Grove"}
                  width={315}
                  height={38}
                  className="w-[237px] lg:w-[315px] h-auto"
                />
              </div>
            </h1>
            <h2 className="mt-[12px] lg:mt-[16px] mx-[20px]" ref={textbox2}>
              <div
                className="text-f16 lg:text-f18 font-medium lg:font-normal text-white text-center opacity-80"
                ref={textbox2in}
              >
                {"One Grove"}
              </div>
            </h2>
            
            {keyvisuals?.map((item, index) => (
              <div
                className={`absolute top-0 left-0 w-full h-full object-cover z-[-1] ${index === 0 ? "" : "opacity-0"}`}
                key={index}
                ref={(el) => (imageRefs.current[index] = el)}
              >
                <div 
                  className="absolute top-0 left-0 w-full h-full"
                  ref={(el) => (imageItems.current[index] = el)}
                >
                  <Image
                    src={item?.src}
                    alt={item?.alt}
                    width={1920}
                    height={958}
                    placeholder="blur"
                    blurDataURL={base64 + blurImg}
                    className={`absolute top-0 left-0 hidden lg:block w-full h-full object-cover`}
                  />
                  <Image
                    src={item?.moSrc}
                    alt={item?.moSrc}
                    width={360}
                    height={800}
                    placeholder="blur"
                    blurDataURL={base64 + blurImg}
                    className={`absolute top-0 left-0 block lg:hidden w-full h-full object-cover`}
                  />
                </div>
              </div>
            ))}
          </>
        )}
        
      </div>
    </div>
  );
}

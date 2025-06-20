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
      // fade in/out sequence
      const tl = gsap.timeline({
        repeat: -1,
        defaults: { ease: "power2.inOut" },
      });

      if(data?.length > 0) {
        data.forEach((_, i) => {
          tl.to(imageRefs.current[i], { opacity: 0, duration: 9, delay: 2 })
            .to(
              imageRefs.current[i == (data?.length-1) ? 0 : i + 1],
              { opacity: 1, scale: 1, duration: 8 },
              "<",
            )
            .to(
              imageRefs.current[i],
              { scale: 1.25, duration: 3, delay: 6 },
              "<",
            );
        });
      } else {
        keyvisuals.forEach((_, i) => {
          tl.to(imageRefs.current[i], { opacity: 0, duration: 9, delay: 2 })
            .to(
              imageRefs.current[i == 4 ? 0 : i + 1],
              { opacity: 1, scale: 1, duration: 8 },
              "<",
            )
            .to(
              imageRefs.current[i],
              { scale: 1.25, duration: 3, delay: 6 },
              "<",
            );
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
          },
        })
        .from(textbox.current, { opacity: 1, y: 0 })
        .from(textbox2.current, { opacity: 1, y: 0 }, "<")
        .to(
          textbox.current,
          { y: "-120%", autoAlpha: 0, duration: 4.8, delay: 2.4 },
          "<",
        )
        .to(
          textbox2.current,
          { y: "-280%", autoAlpha: 0, duration: 4.9, delay: 0.8 },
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
                className={`absolute flex flex-col items-center justify-center top-0 left-0 w-full h-full object-cover z-[-1] ${index === 0 ? "" : "opacity-0 scale-125"}`}
                key={index}
                ref={(el) => (imageRefs.current[index] = el)}
              >
                <h1 className="relative z-[1]">
                  <div className="flex flex-row items-center textboxes font-chap font-bold text-[28px] lg:text-[48px] tracking-widest text-white" ref={textbox}>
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
                <h2 className="mt-[12px] lg:mt-[16px] mx-[20px] relative z-[1]" ref={textbox2}>
                  <div
                    className="text-[1rem] lg:text-[1.375rem] font-medium opacity-60 text-center"
                    ref={textbox2in}
                  >
                    {item?.subTitle}
                  </div>
                </h2>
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
            ))}
          </>
        ) : (
          <>
            <h1>
              <div className="flex flex-row items-center textboxes" ref={textbox}>
                <Image
                  src="/images/main/img_visual_logo.svg"
                  alt={"One Grove"}
                  width={366}
                  height={44}
                  className="w-[279px] lg:w-[366px] h-auto"
                />
              </div>
            </h1>
            <h2 className="mt-[12px] lg:mt-[16px] mx-[20px]" ref={textbox2}>
              <div
                className="text-[1rem] lg:text-[1.375rem] font-medium opacity-60 text-center"
                ref={textbox2in}
              >
                {"One Grove"}
              </div>
            </h2>
            
            {keyvisuals?.map((item, index) => (
              <div
                className={`absolute top-0 left-0 w-full h-full object-cover z-[-1] ${index === 0 ? "" : "opacity-0 scale-125"}`}
                key={index}
                ref={(el) => (imageRefs.current[index] = el)}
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
            ))}
          </>
        )}
        
      </div>
    </div>
  );
}

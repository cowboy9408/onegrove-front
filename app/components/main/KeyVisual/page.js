"use client";

import Image from "next/image";
import React, { useLayoutEffect, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./style.scss";

// gsap.registerPlugin(ScrollTrigger);

export default function KeyVisual({ data }) {
  console.log(data);
  const container = useRef();
  const textbox = useRef();
  const keyvisual = useRef();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: () => `+=${container.current.scrollHeight}`,
          pin: true,
          scrub: 0.1,
          // markers: true,
          pinType: "fixed",
          // pinSpacing: true,
          // snap: {
          //   duration: 0.3,
          //   ease: "power1.out",
          // },
          // anticipatePin: 1,
          markers: true,
        },
      });

      timeline
        .to(textbox.current, { opacity: 1, y: 0 })
        .to(
          textbox.current,
          { autoAlpha: 0, opacity: 1, y: "-104%", duration: 0, delay: 0 },
          "<",
        )
        // .to(section2Image1.current, { opacity: 1, y: 0 })
        .to(textbox.current, { opacity: 1, y: "-100%" })
        .to(textbox.current, { opacity: 0 }, "<")
        .to(textbox.current, { autoAlpha: 1, opacity: 1, y: 0 }, "<")
        .to(textbox.current, { opacity: 0.7, y: "-4.5%", scale: 0.9 }, "<");
      // .to(section2Image2.current, { opacity: 1, y: 0 })
      //.to(section2Box3.current, { opacity: 1, y: '-200%'  })
      // .to(section2Image3.current, { opacity: 1, y: 0 })
    });
    return () => ctx.revert();
  }, []);

  // useGSAP(
  //   () => {
  //     const containerEl = container.current;
  //     const textboxEl = textbox.current;
  //     const subtitleEl = subtitle.current;

  //     if (!containerEl || !textboxEl || !subtitleEl) {
  //       return;
  //     }

  //     const ani = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: containerEl,
  //         start: "top top",
  //         end: () => `+=${containerEl.scrollWidth}`,
  //         scrub: true,
  //         pin: true,
  //         anticipatePin: 1,
  //         markers: true
  //       },
  //     });

  //     ani
  //       .to(containerEl, {
  //         duration: 0.5,
  //       })
  //       .to(
  //         textboxEl,
  //         {
  //           opacity: 0,
  //           scale: 3,
  //           y: "100%",
  //           duration: 2,
  //           ease: "circ.inOut",
  //         },
  //         ">",
  //       )
  //     //   .to(
  //     //     cardsEl,
  //     //     {
  //     //       marginTop: -160,
  //     //       duration: 2,
  //     //       ease: "circ.inOut",
  //     //     },
  //     //     "<",
  //     //   )
  //     //   .to(
  //     //     cardsEl,
  //     //     {
  //     //       x: () => -cardsEl.scrollWidth + descriptionEl.clientWidth,
  //     //       ease: "none",
  //     //       duration: 4,
  //     //     },
  //     //     ">",
  //     //   )
  //     //   .to(
  //     //     containerEl,
  //     //     {
  //     //       backgroundColor: "#F3F4F6",
  //     //       duration: 1,
  //     //     },
  //     //     "-=1",
  //     //   );
  //   },
  //   { scope: container },
  // );

  return (
    <div ref={container}>
      <div className="key-visual">
        <h1>
          <ul className="flex flex-row items-center" ref={textbox}>
            <li className="box mr-[16px]">
              <Image
                src={"/images/main/img_visual_logo1.svg"}
                alt={data?.img?.title || ""}
                width={57}
                height={59}
              />
            </li>
            <li className="box mr-[22px]">
              <Image
                src={"/images/main/img_visual_logo2.svg"}
                alt={data?.img?.title || ""}
                width={47}
                height={59}
              />
            </li>
            <li className="box mr-[16px]">
              <Image
                src={"/images/main/img_visual_logo3.svg"}
                alt={data?.img?.title || ""}
                width={33}
                height={59}
              />
            </li>
            <li className="box min-w-[22px]"></li>
            <li className="box mr-[20px]">
              <Image
                src={"/images/main/img_visual_logo4.svg"}
                alt={data?.img?.title || ""}
                width={51}
                height={59}
              />
            </li>
            <li className="box mr-[10px]">
              <Image
                src={"/images/main/img_visual_logo5.svg"}
                alt={data?.img?.title || ""}
                width={43}
                height={59}
              />
            </li>
            <li className="box mr-[9px]">
              <Image
                src={"/images/main/img_visual_logo6.svg"}
                alt={data?.img?.title || ""}
                width={57}
                height={59}
              />
            </li>
            <li className="box mr-[15px]">
              <Image
                src={"/images/main/img_visual_logo7.svg"}
                alt={data?.img?.title || ""}
                width={52}
                height={59}
              />
            </li>
            <li>
              <Image
                src={"/images/main/img_visual_logo8.svg"}
                alt={data?.img?.title || ""}
                width={33}
                height={59}
              />
            </li>
          </ul>
        </h1>
        <h2 className="title3 mt-[18px]">{data?.img?.subtitle}</h2>
        <Image
          src={data?.img?.src}
          alt={data?.img?.alt || ""}
          width={1920}
          height={958}
        />
      </div>
      <div className="h-screen"></div>
    </div>
  );
}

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
          pin: true,
          scrub: 0.1,
          // markers: true,
          pinType: "fixed",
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
      <div className="key-visual">
        <h1>
          <ul className="flex flex-row items-center textboxes scale-150 opacity-0 blur-lg" ref={textbox}>
            <li className="box mr-[9px] lg:mr-[16px]">
              <Image
                src={"/images/main/img_visual_logo1.svg"}
                alt={data?.keyvisual?.title || ""}
                width={57}
                height={59}
                className="w-[32px] lg:w-[57px] h-auto"
              />
            </li>
            <li className="box mr-[12px] lg:mr-[22px]">
              <Image
                src={"/images/main/img_visual_logo2.svg"}
                alt={data?.keyvisual?.title || ""}
                width={47}
                height={59}
                className="w-[26px] lg:w-[47px] h-auto"
              />
            </li>
            <li className="box mr-0 lg:mr-[16px]">
              <Image
                src={"/images/main/img_visual_logo3.svg"}
                alt={data?.keyvisual?.title || ""}
                width={33}
                height={59}
                className="w-[19px] lg:w-[33px] h-auto"
              />
            </li>
            <li className="box min-w-[22px]"></li>
            <li className="box mr-[12px] lg:mr-[20px]">
              <Image
                src={"/images/main/img_visual_logo4.svg"}
                alt={data?.keyvisual?.title || ""}
                width={51}
                height={59}
                className="w-[28px] lg:w-[33px] h-auto"
              />
            </li>
            <li className="box mr-[6px] lg:mr-[10px]">
              <Image
                src={"/images/main/img_visual_logo5.svg"}
                alt={data?.keyvisual?.title || ""}
                width={43}
                height={59}
                className="w-[24px] lg:w-[43px] h-auto"
              />
            </li>
            <li className="box mr-[5px] lg:mr-[9px]">
              <Image
                src={"/images/main/img_visual_logo6.svg"}
                alt={data?.keyvisual?.title || ""}
                width={57}
                height={59}
                className="w-[32px] lg:w-[57px] h-auto"
              />
            </li>
            <li className="box mr-[8px] lg:mr-[15px]">
              <Image
                src={"/images/main/img_visual_logo7.svg"}
                alt={data?.keyvisual?.title || ""}
                width={52}
                height={59}
                className="w-[29px] lg:w-[52px] h-auto"
              />
            </li>
            <li>
              <Image
                src={"/images/main/img_visual_logo8.svg"}
                alt={data?.keyvisual?.title || ""}
                width={33}
                height={59}
                className="w-[19px] lg:w-[33px] h-auto"
              />
            </li>
          </ul>
        </h1>
        <h2 className="text-body3 lg:text-title3 font-medium mt-[18px]" ref={textbox2}>{data?.keyvisual?.subtitle}</h2>
        <Image
          src={data?.keyvisual?.src}
          alt={data?.keyvisual?.alt || ""}
          width={1920}
          height={958}
          ref={imageBox}
        />
      </div>
    </div>
  );
}

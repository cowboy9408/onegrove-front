"use client";

import Image from "next/image";
import React, { useLayoutEffect, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./style.scss";

// gsap.registerPlugin(ScrollTrigger);

export default function KeyVisual({ data }) {
  const container = useRef();
  const mainbox = useRef();
  const textbox = useRef();
  const textbox2 = useRef();
  const textbox2in = useRef();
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
          scrub: 0.3,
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
      gsap.to(textbox2in.current, { opacity: 0.8, scale: 1, duration: 1.3, delay: 0.7, ease: 'power1.inOut'})
      gsap.to(textbox2in.current, { opacity: 0.8, scale: 1, filter: 'blur(0px)', duration: 1.0, delay: 0.9, ease: 'power1.inOut'});

      timeline
        .from(boxes, { opacity: 1, y: 0, ease: 'power3.inOut'})
        .from(textbox2.current, { opacity: 1, y: 0 })
        // .to(mainbox.current, { marginTop: (window.innerHeight / 4) , duration: 5.0, ease: 'power1.in'})
        .to(
          boxes,
          { scale: 1.22, autoAlpha: 0, duration: 4.5, 
            stagger: {
              each: 0.12,
              from: 'random'
            },
            delay: 0
          },
          "<"
        )
        .to(
          textbox2.current,
          { duration: 2.8, y: '-100%', delay: 3.5 },
          "<"
        )
        .to(
          textbox2.current,
          { scale: 1, autoAlpha: 0, duration: 5.5 },
          "<"
        );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="relative h-screen overflow-hidden z-[-1]">
      <div className="main-visual" ref={mainbox}>
        <h1>
          <ul className="flex flex-row items-center textboxes scale-150 opacity-0 blur-xl" ref={textbox}>
            <li className="box mr-[7px] xl:mr-[12px]">
              <Image
                src={"/images/main/img_visual_logo1.svg"}
                alt={data?.keyvisual?.title || ""}
                width={43}
                height={45}
                className="w-[25px] xl:w-[43px] h-auto"
              />
            </li>
            <li className="box mr-[10px] xl:mr-[17px]">
              <Image
                src={"/images/main/img_visual_logo2.svg"}
                alt={data?.keyvisual?.title || ""}
                width={36}
                height={46}
                className="w-[21px] xl:w-[36px] h-auto"
              />
            </li>
            <li className="box mr-0 xl:mr-[12px]">
              <Image
                src={"/images/main/img_visual_logo3.svg"}
                alt={data?.keyvisual?.title || ""}
                width={25}
                height={43}
                className="w-[14px] xl:w-[25px] h-auto"
              />
            </li>
            <li className="box min-w-[17px]"></li>
            <li className="box mr-[9px] xl:mr-[16px]">
              <Image
                src={"/images/main/img_visual_logo4.svg"}
                alt={data?.keyvisual?.title || ""}
                width={39}
                height={45}
                className="w-[22px] xl:w-[39px] h-auto"
              />
            </li>
            <li className="box mr-[4px] xl:mr-[7px]">
              <Image
                src={"/images/main/img_visual_logo5.svg"}
                alt={data?.keyvisual?.title || ""}
                width={33}
                height={43}
                className="w-[19px] xl:w-[33px] h-auto"
              />
            </li>
            <li className="box mr-[4px] xl:mr-[7px]">
              <Image
                src={"/images/main/img_visual_logo6.svg"}
                alt={data?.keyvisual?.title || ""}
                width={43}
                height={45}
                className="w-[25px] xl:w-[43px] h-auto"
              />
            </li>
            <li className="box mr-[6px] xl:mr-[11px]">
              <Image
                src={"/images/main/img_visual_logo7.svg"}
                alt={data?.keyvisual?.title || ""}
                width={39}
                height={44}
                className="w-[23px] xl:w-[39px] h-auto"
              />
            </li>
            <li>
              <Image
                src={"/images/main/img_visual_logo8.svg"}
                alt={data?.keyvisual?.title || ""}
                width={25}
                height={43}
                className="w-[14px] xl:w-[25px] h-auto"
              />
            </li>
          </ul>
        </h1>
        <h2 className="mt-[20px] xl:mt-[27px]" ref={textbox2}>
          <div className="text-body4 xl:text-body3 font-medium scale-150 opacity-0 blur-xl" ref={textbox2in}>{data?.keyvisual?.subtitle}</div>
        </h2>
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

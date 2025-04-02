'use client';

import Image from "next/image";
import React, { useLayoutEffect, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import "./style.scss";

gsap.registerPlugin(ScrollTrigger);

export default function KeyVisual({ data }) {
  console.log(data);
  const container = useRef();

  // useGSAP(
  //   () => {
  //     const boxes = gsap.utils.toArray('.box');

  //     if (!boxes) {
  //       return;
  //     }
  //     // boxes.forEach((box) => {
  //     //   gsap.from(box,{
  //     //     yPercent:100,
  //     //     autoAlpha:0,
  //     //     // rotation:100,
  //     //     y:100,
  //     //     x:100,
  //     //     // scale:10,
  //     //     duration:1,
  //     //     ease:"circ.out",
  //     //     stagger:{
  //     //       amount:3,
  //     //       from:"random"
  //     //     },
  //     //     scrollTrigger:{
  //     //       trigger: text,
  //     //       start:"top bottom",
  //     //       end:"+=400",
  //     //       markers:true,
  //     //     }
  //     //   })
      
  //     //   gsap.to(box, {
  //     //     x: 300,
  //     //     scrollTrigger: {
  //     //       trigger: box,
  //     //       start: 'bottom bottom',
  //     //       end: 'top 20%',
  //     //       scrub: true,
  //     //     },
  //     //   });
  //     // });
  //     gsap
  //       .timeline({
  //         scrollTrigger:{
  //           trigger: container,
  //           start:"top bottom",
  //           end:"+=400",
  //           markers:true,
  //         }
  //       })
  //       .from(boxes,{
  //         yPercent:100,
  //         autoAlpha:0,
  //         // rotation:100,
  //         y:100,
  //         x:100,
  //         // scale:10,
  //         duration:1,
  //         // ease:"circ.out",
  //         stagger:{
  //           amount:3,
  //           from:"random"
  //         }
  //       })
  //   },
  //   { scope: container }
  // );

  return (
    <div ref={container}>
      <div className="key-visual">
        <h1>
          <ul className="flex flex-row items-center">
            <li className="box mr-[16px]"><Image src={'/images/main/img_visual_logo1.svg'} alt={data?.img?.title || ""} width={57} height={59} /></li>
            <li className="box mr-[22px]"><Image src={'/images/main/img_visual_logo2.svg'} alt={data?.img?.title || ""} width={47} height={59} /></li>
            <li className="box mr-[16px]"><Image src={'/images/main/img_visual_logo3.svg'} alt={data?.img?.title || ""} width={33} height={59} /></li>
            <li className="box min-w-[22px]"></li>
            <li className="box mr-[20px]"><Image src={'/images/main/img_visual_logo4.svg'} alt={data?.img?.title || ""} width={51} height={59} /></li>
            <li className="box mr-[10px]"><Image src={'/images/main/img_visual_logo5.svg'} alt={data?.img?.title || ""} width={43} height={59} /></li>
            <li className="box mr-[9px]"><Image src={'/images/main/img_visual_logo6.svg'} alt={data?.img?.title || ""} width={57} height={59} /></li>
            <li className="box mr-[15px]"><Image src={'/images/main/img_visual_logo7.svg'} alt={data?.img?.title || ""} width={52} height={59} /></li>
            <li><Image src={'/images/main/img_visual_logo8.svg'} alt={data?.img?.title || ""} width={33} height={59} /></li>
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

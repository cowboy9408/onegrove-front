"use client";
import Image from "next/image";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import "./style.scss";

// gsap.registerPlugin(ScrollTrigger);

export default function KeyVisual({ data }) {
  const container = useRef();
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
      
      gsap.to(imageBox.current, { opacity: 1, scale: 1, duration: 13.5, ease: 'power3.out'})
      // gsap.to(textbox.current, { opacity: 1, scale: 1, duration: 1.3, delay: 0.3, ease: 'power1.inOut'})
      // gsap.to(textbox.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.0, delay: 0.7, ease: 'power1.inOut'});
      // gsap.to(textbox2in.current, { opacity: 0.8, scale: 1, duration: 1.3, delay: 0.7, ease: 'power1.inOut'})
      // gsap.to(textbox2in.current, { opacity: 0.8, scale: 1, filter: 'blur(0px)', duration: 1.0, delay: 0.9, ease: 'power1.inOut'});

      timeline
        .from(textbox.current, { opacity: 1, y: 0, ease: 'power3.inOut'})
        .from(textbox2.current, { opacity: 1, y: 0 })
        // .to(mainbox.current, { marginTop: (window.innerHeight / 4) , duration: 5.0, ease: 'power1.in'})
        .to(
          textbox.current,
          { y: '-120%', autoAlpha: 0, duration: 4.8, 
            // stagger: {
            //   each: 0.7,
            //   from: 'random'
            // },
            delay: 2.4
          },
          "<"
        )
        .to(textbox2.current, { y: '-280%', duration: 4.9, autoAlpha: 0, delay: 0.8 }, "<")
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative h-svh overflow-hidden z-[-1]">
      <div className="main-visual h-svh" ref={container}>
        <h1>
          <div className="flex flex-row items-center textboxes" ref={textbox}>
            <Image
              src={"/images/main/img_visual_logo.svg"}
              alt={data?.keyvisual?.title || ""}
              width={366}
              height={44}
              className="w-[279px] xl:w-[366px] h-auto"
            />
          </div>
        </h1>
        <h2 className="mt-[12px] xl:mt-[16px]" ref={textbox2}>
          <div className="text-[1rem] xl:text-[1.375rem] font-medium opacity-60" ref={textbox2in}>{data?.keyvisual?.subtitle}</div>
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

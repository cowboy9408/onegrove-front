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
  const imageBox = useRef();

  useLayoutEffect(() => {
    if (!data || data.length === 0) return;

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

      const boxes = gsap.utils.toArray(".textboxes span");

      gsap.to(imageBox.current, {
        opacity: 1,
        scale: 1,
        duration: 13.5,
        ease: "power3.out",
      });

      timeline
        .from(textbox.current, { opacity: 1, y: 0, ease: "power3.inOut" })
        .from(textbox2.current, { opacity: 1, y: 0 })
        // .to(mainbox.current, { marginTop: (window.innerHeight / 4) , duration: 5.0, ease: 'power1.in'})
        .to(
          textbox.current,
          {
            y: "-250px",
            autoAlpha: 0,
            duration: 3.8,
            // stagger: {
            //   each: 0.7,
            //   from: 'random'
            // },
            delay: 0,
          },
          "<",
        )
        .to(
          textbox2.current,
          { y: "-280px", duration: 3.9, autoAlpha: 0, delay: 0.1 },
          "<",
        );
    });
    return () => ctx.revert();
  }, [data]);

  if (!data) return <></>;

  return (
    <div className="relative h-svh overflow-hidden z-[-1]">
      <div className="key-visual h-svh" ref={container}>
        <div className="text-area">
          <h1 className="text-[30px] lg:text-f44 textboxes" ref={textbox}>
            <span className="text-[30px] lg:text-f44 font-chap">
              {data[0]?.keyVisualTitle}
            </span>
          </h1>
          <h2 className="text-f14 lg:text-f18 lg:mt-[10px] mx-0" ref={textbox2}>
            <div
              className="opacity-80 lg:opacity-90 text-center"
              ref={textbox2in}
            >
              {data[0]?.keyVisualSubTitle}
            </div>
          </h2>
          {/*<h2 className="text-f14 lg:text-f22 lg:mt-2.5 visible lg:hidden">*/}
          {/*  {data[0]?.mainImg.MoSubtitle}*/}
          {/*</h2>*/}
        </div>
        { data[0]?.keyVisualPc ? (
          <Image
            src={data[0]?.keyVisualPc || ""}
            alt={data[0]?.keyVisualTitle || ""}
            width={1920}
            height={958}
            ref={imageBox}
            placeholder="blur"
            blurDataURL={base64 + blurImg}
            className="lg:block hidden"
          />
        ) : (
          <></>
        )}

        {data[0]?.keyVisualMo ? (
          <Image
            src={data[0]?.keyVisualMo}
            alt={data[0]?.keyVisualTitle || ""}
            width={1920}
            height={958}
            ref={imageBox}
            placeholder="blur"
            blurDataURL={base64 + blurImg}
            className="block lg:hidden"
          />
        ) : (<></>)}
        
        
      </div>
    </div>
  );
}

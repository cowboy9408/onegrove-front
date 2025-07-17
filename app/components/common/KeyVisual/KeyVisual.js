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

  useLayoutEffect(() => {
    if (!data || data.length === 0) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // fade in/out sequence
      const tl = gsap.timeline({
        repeat: -1,
        defaults: { ease: "power2.inOut" },
      });

      if (data?.length > 1) {
        data.forEach((_, i) => {
          tl.to(imageRefs.current[i], { opacity: 0, duration: 9, delay: 2 })
            .to(
              imageRefs.current[i == data?.length - 1 ? 0 : i + 1],
              { opacity: 1, duration: 8 },
              "<",
            )
            .to(imageRefs.current[i], { scale: 1, duration: 3, delay: 6 }, "<");
        });
      } else if (data?.length === 1) {
        // 1장일 때 - 1번만 실행 (repeat 없음)

        imageRefs.current.forEach((ref) => {
          if (ref) {
            const img = ref.querySelector("img");
            if (img) {
              gsap.set(img, { scale: 1.25 });
            }
          }
        });

        //gsap.set(imageRefs.current[0], { scale: 1.1 });
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
        });

        tl.to(imageRefs.current[0]?.querySelector("img"), {
          scale: 1,
          duration: 4,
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
        .to(textbox.current, {
          y: "-120%",
          autoAlpha: 0,
          duration: 4.8,
          delay: 2.4,
        })
        .to(
          textbox2.current,
          { y: "-280%", autoAlpha: 0, duration: 4.9, delay: 0.8 },
          "<",
        );
    });

    return () => ctx.revert();
  }, [data]);

  if (!data) return <></>;

  return (
    <div className="relative h-svh overflow-hidden z-[-1]">
      <div className="key-visual h-svh" ref={container}>
        {data?.length > 0 ? (
          <>
            {data?.map((item, index) => (
              <div
                className={`absolute flex flex-col items-center justify-center top-0 left-0 w-full h-full object-cover z-[-1] ${index === 0 ? "" : "opacity-0"}`}
                key={index}
                ref={(el) => (imageRefs.current[index] = el)}
              >
                <div className="text-area">
                  <h1
                    className="text-[30px] lg:text-f44 textboxes !leading-[1.2]"
                    ref={textbox}
                  >
                    <span className="text-[30px] lg:text-f44 font-chap !leading-[1.2]">
                      {item?.keyVisualTitle}
                    </span>
                  </h1>
                  <h2
                    className="text-f14 lg:text-f18 mt-2 lg:mt-[10px] mx-0"
                    ref={textbox2}
                  >
                    <div
                      className="opacity-80 lg:opacity-90 text-center whitespace-pre-line"
                      ref={textbox2in}
                      dangerouslySetInnerHTML={{__html: item?.keyVisualSubTitle}}
                    >
                      {/* {item?.keyVisualSubTitle} */}
                    </div>
                  </h2>
                  {/*<h2 className="text-f14 lg:text-f22 lg:mt-2.5 visible lg:hidden">*/}
                  {/*  {item?.mainImg.MoSubtitle}*/}
                  {/*</h2>*/}
                </div>
                {item?.keyVisualPc ? (
                  <Image
                    src={item?.keyVisualPc || ""}
                    alt={item?.keyVisualTitle || ""}
                    width={1920}
                    height={958}
                    placeholder="blur"
                    blurDataURL={base64 + blurImg}
                    className={`absolute top-0 left-0 hidden lg:block w-full h-full object-cover`}
                  />
                ) : (
                  <></>
                )}

                {item?.keyVisualMo ? (
                  <Image
                    src={item?.keyVisualMo}
                    alt={item?.keyVisualTitle || ""}
                    width={1920}
                    height={958}
                    placeholder="blur"
                    blurDataURL={base64 + blurImg}
                    className={`absolute top-0 left-0 block lg:hidden w-full h-full object-cover`}
                  />
                ) : (
                  <></>
                )}
              </div>
            ))}
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
}

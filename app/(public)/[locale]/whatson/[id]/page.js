"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import Editor from "@/app/components/lifestyle/detail/editor/editor";

const data = {
  1: {
    title: "LUSH 마곡 원그로브점 오픈 프로모션",
    date: "2025. 05. 15 - 2025. 06. 30",
    kvImg: {
      pc: { src: "/images/whatson/detail/01/pc.png", alt: "pc" },
      mo: { src: "/images/whatson/detail/01/mo.png", alt: "mo" },
    },
    editor: `<h3 class="">마곡 원그로브점이 오픈했어요!</h3>
<strong class="">마곡 원그로브점을 방문하여 나에게 딱 맞는 제품을 구매하신 고객님께는
LUSH가 준비한 선물을 드려요!</strong>
<p>러쉬 마곡 원그로브점의 오픈 소식을 듣고 방문해 준 모든 고객님들 중
매장을 방문하여 진행 중인 프로모션에 참여하고 나의 최애 제품을 찾아 제품을 구매하신 고객님에게
선착순 100명을 대상으로 입욕제 선물을 드려요!</p>
`,
    img: "/images/whatson/detail/01/img.png",
  },
};

export default function Detail() {
  console.log(data);
  const { id } = useParams();
  const [currentData, setCurrentData] = useState(null);

  useEffect(() => {
    if (id && data[id]) {
      setCurrentData(data[id]);
    } else {
      setCurrentData(null);
    }
  }, [id]);

  return (
    <div>
      <div className="whatson-detail detail-wrap">
        <div className="h-full relative max-h-[400px] xl:w-full xl:max-h-[540px]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full box-border text-center">
            <h1 className=" px-5 text-[32px] font-bold text-center text-white break-words break-keep xl:text-h2">
              {currentData?.title}
            </h1>
            <p className="text-white">{currentData?.date}</p>
          </div>
          <div className="w-full h-full max-h-[400px] xl:max-h-[540px] overflow-hidden ">
            <Image
              src={currentData?.kvImg.pc.src}
              alt={currentData?.kvImg.pc.alt}
              width={1920}
              height={540}
              className="w-full h-full object-cover hidden xl:block"
            />
            <Image
              src={currentData?.kvImg.mo.src}
              alt={currentData?.kvImg.mo.alt}
              width={1920}
              height={400}
              className="w-full h-full object-cover block xl:hidden"
            />
          </div>
        </div>

        <div className="w-full mx-auto px-5 mt-[60px] xl:max-w-[1320px] box-border xl:mt-[80px]">
          <Editor data={currentData?.editor} />
          <div className="mt-[32px] xl:mt-[60px]">
            <Image
              src={currentData?.img}
              alt={"img"}
              width={1280}
              height={715}
            />
          </div>
          <div className="">
            <a
              className="mt-[40px] mx-auto button-basic bg-themeBlack xl:mt-[100px]"
              href="/"
              target="_blank"
            >
              <span className="txt">브랜드 자세히 보기</span>
            </a>
          </div>
        </div>

        <div className="w-full max-w-[calc(100%-40px)] box-border xl:max-w-[1320px] mt-[40px] pt-[33px] pb-[60px] mx-auto border-t border-themeGrayCC xl:pt-[60px] xl:mt-[60px] xl:mb-[100px]">
          <Link
            className={"button-basic bg-themeWhite mx-auto"}
            href={"/whatson"}
          >
            <span className="txt">목록으로</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

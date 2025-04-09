"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import testImg from "@images/lifestyle/list-img-01.png";
import "../style.scss";
import React from "react";
import Editor from "@/app/components/lifestyle/detail/editor";
import GridList from "@/app/components/lifestyle/detail/gridList";
import BrandInfo from "@/app/components/lifestyle/detail/brandInfo";

export default function Detail() {
  const { id } = useParams();
  const data = {
    1: {
      editor:
        "<p>LifeWear는 다른 말로 하면 궁극의 일상복이라 할 수 있습니다.</p>\n" +
        "          <br />\n" +
        "          <p>\n" +
        "            우리가 살아가는 시간 대부분이 ‘일상’이기 때문에 우리가 매일 입는\n" +
        "            옷은 편안하고 기능적이어야 합니다. 동시에 옷은 일상의 즐거움이 될 수\n" +
        "            있어야 합니다.\n" +
        "          </p>\n" +
        "          <p>\n" +
        "            이는 통기성이나 가벼움을 의미할 수도 있고 모던한 핏이나 실루엣을\n" +
        "            의미 할 수도 있습니다.\n" +
        "          </p>\n" +
        "          <p>\n" +
        "            편안하고 좋은 옷을 만들려면 이처럼 다양한 요소를 고려해야 합니다.\n" +
        "          </p>\n" +
        "          <p>\n" +
        "            유니클로의 목표는 작은 부분 까지 세심하게 고려한 베이직한 아이템으로\n" +
        "            입는 사람의 기분까지 좋아지게 하는 것입니다.\n" +
        "          </p>\n" +
        "          <br />\n" +
        "          <p>\n" +
        "            심플함, 퀄리티, 내구성을 바탕으로 실용적인 미의식과 사려 깊은\n" +
        "            디테일을 갖추며 당신의 생활에 맞춰\n" +
        "          </p>\n" +
        "          <p>\n" +
        "            더 가볍고, 편안하고, 더 나은 디자인으로 끊임없이 진화하는 옷입니다.\n" +
        "          </p>",
      grid: [
        {
          id: 1,
          smImg: [
            { src: "./", alt: "imgSm" },
            { src: "./", alt: "imgSm" },
            { src: "./", alt: "imgSm" },
            { src: "./", alt: "imgSm" },
          ],
          lgImg: {
            src: "./",
            alt: "imgLg",
          },
          timeTable: [
            { day: "mon", start: "10:30", end: "21:00" },
            { day: "tue", start: "10:00", end: "21:00" },
            { day: "wed", start: "10:00", end: "21:00" },
            { day: "thu", start: "10:00", end: "21:00" },
            { day: "fri", start: "10:00", end: "21:00" },
            { day: "sat", start: "10:00", end: "21:00" },
            { day: "sun", start: "10:00", end: "21:00" },
          ],
        },
      ],
      brandInfo: {
        call: "02) 1234-5678",
        address: "원그로브몰 1층 104~107호",
        web: "https://www.uniqlo.com/kr/ko/",
        sns: [
          { name: "insta", link: "/" },
          { name: "facebook", link: "/" },
          { name: "youtube", link: "/" },
          { name: "x", link: "/" },
        ],
      },
    },
  };
  return (
    <div>
      <div className="detail-wrap">
        <div className="w-full mx-auto px-5 lg:max-w-[1780px] box-border ">
          <h1 className="text-[32px] font-bold text-center lg:text-h2 ">
            UNIQLO]]
          </h1>
          <div className="mt-1.5 text-[12px] text-center lg:text-body2 lg:mt-[20px]">
            <p className="font-bold">“This is LifeWear”</p>
            라이프웨어는 모두의 삶을 더욱 풍요롭게 만들기 위해 탄생한 옷입니다.
            <br /> 시대와 유행을 초월하는 실용적이고 품질 높은 옷으로 일상의
            모든 순간을 위한 최적의 스타일을 제안합니다.
          </div>
        </div>

        <div className="relative w-full h-full max-h-[160px] mt-[60px] overflow-hidden lg:max-h-[600px] lg:mt-[150px] ">
          <Image
            src={testImg}
            alt={"testImg"}
            width={1920}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>
        <Editor data={data.editor} />
        <GridList data={data.grid} />
        <BrandInfo data={data.brandInfo} />
      </div>
    </div>
  );
}

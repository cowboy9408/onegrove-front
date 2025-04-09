"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import testImg from "@images/lifestyle/list-img-01.png";
import "../style.scss";
import React, { useEffect, useState } from "react";
import Editor from "@/app/components/lifestyle/detail/editor";
import GridList from "@/app/components/lifestyle/detail/gridList";
import BrandInfo from "@/app/components/lifestyle/detail/brandInfo";
import Insta from "@images/icon/ic-40-sns-instagram.svg";
import facebook from "@images/icon/ic-40-sns-facebook.svg";
import youtube from "@images/icon/ic-40-sns-youtube.svg";
import snsx from "@images/icon/ic-40-sns-x.svg";
export default function Detail() {
  const { id } = useParams();
  const [currentData, setCurrentData] = useState(null);
  const data = {
    1: {
      title: "디라이프스타일키친",
      kvImg: {
        pc: { src: "/images/lifestyle/detail/01/pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/01/mo.png", alt: "mo" },
      },
      editor:
        "설탕 0%의 저탄고지 식단, 지중해 식단, 파이토케미컬 식단의 디-라이프스타일 키친.\n" +
        "디-라이프스타일 키친에서 남프랑스의 달콤한 삶과 쉼을 경험하세요.\n" +
        "<생활의 달인> 3회 방영, 드라마 촬영 맛집, 네이버 예약 맛집.",

      grid: [
        {
          id: 1,
          smImg: [
            { src: "/images/lifestyle/detail/01/img1.png", alt: "imgSm" },
            { src: "/images/lifestyle/detail/01/img2.png", alt: "imgSm" },
            { src: "/images/lifestyle/detail/01/img3.png", alt: "imgSm" },
            { src: "/images/lifestyle/detail/01/img4.png", alt: "imgSm" },
          ],
          lgImg: {
            src: "/images/lifestyle/detail/01/img5.png",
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
        web: "https://dlifestyle.co.kr/",
        sns: [{ name: "insta", link: "https://dlifestyle.co.kr/", src: Insta }],
      },
    },
  };
  useEffect(() => {
    if (id && data[id]) {
      setCurrentData(data[id]);
    } else {
      setCurrentData(null);
    }
  }, [id]);

  return (
    <div>
      <div className="detail-wrap">
        <div className="w-full mx-auto px-5 lg:max-w-[1780px] box-border ">
          <h1 className="text-[32px] font-bold text-center lg:text-h2 ">
            {currentData?.title}
          </h1>
          <div className="mt-1.5 text-[12px] text-center lg:text-body2 lg:mt-[20px]">
            {currentData?.editor}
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
        <Editor data={currentData?.editor} />
        <GridList data={currentData?.grid} />
        <BrandInfo data={currentData?.brandInfo} />
      </div>
    </div>
  );
}

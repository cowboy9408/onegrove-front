"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import testImg from "@images/lifestyle/list-img-01.png";
import "../style.scss";
import React, { useEffect, useState } from "react";
import Editor from "@/app/components/lifestyle/detail/editor/editor";
import GridList from "@/app/components/lifestyle/detail/GridList/gridList";
import BrandInfo from "@/app/components/lifestyle/detail/BrandInfo/brandInfo";
import Insta from "@images/icon/ic-40-sns-instagram.svg";
import facebook from "@images/icon/ic-40-sns-facebook.svg";
import youtube from "@images/icon/ic-40-sns-youtube.svg";
import snsx from "@images/icon/ic-40-sns-x.svg";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";

const data = {
  1: {
    title: "디라이프스타일키친",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/01/pc.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/01/mo.png", alt: "mo" },
    },
    subTitle: `<p class="font-bold">젊음·건강·아름다움 디-라이프스타일 키친</p>`,
    editor: `<p>설탕 0%의 저탄고지 식단, 지중해 식단, 파이토케미컬 식단의 디-라이프스타일 키친. <br>
디-라이프스타일 키친에서 남프랑스의 달콤한 삶과 쉼을 경험하세요. <br>
<생활의 달인> 3회 방영, 드라마 촬영 맛집, 네이버 예약 맛집.</p>`,
    gridList: {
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

    brandInfo: {
      call: "02) 1234-5678",
      address: "원그로브몰 1층 104~107호",
      web: "https://dlifestyle.co.kr/",
      sns: [{ name: "insta", link: "https://dlifestyle.co.kr/", src: Insta }],
    },
  },
  2: {
    title: "버거킹",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/02/pc.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/02/mo.png", alt: "mo" },
    },
    subTitle: `<p class="font-bold">고기를 직접 불에 구워, 가장 맛있는 햄버거</p>`,
    editor: `<p>프리미엄 QSR(Quick Service Restaurant) 브랜드로 자리매김한 버거킹을 원그로브에서 만나보세요.<br>
1984년 종로점을 오픈하며 한국에 진출한 이래, 현재 전국에서 515개 매장을 운영 중인 버거킹은 좋은 품질의 제품(Quality), 친절한 서비스(Service), 청결한 매장(Cleanliness)을 약속합니다.<br>
더욱 풍성하고 맛있는 제품과 정성을 다하는 고객 서비스로 여러분께 더욱 가까이 다가가도록 하겠습니다.</p>`,
    gridList: {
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
        { day: "mon", start: "10:00", end: "22:00" },
        { day: "tue", start: "10:00", end: "22:00" },
        { day: "wed", start: "10:00", end: "22:00" },
        { day: "thu", start: "10:00", end: "22:00" },
        { day: "fri", start: "10:00", end: "22:00" },
        { day: "sat", start: "10:00", end: "22:00" },
        { day: "sun", start: "10:00", end: "22:00" },
      ],
    },

    brandInfo: {
      call: "070-7459-7517",
      address: "원그로브 B1F",
      web: "https://www.burgerking.co.kr",
      sns: [
        { name: "insta", link: "https://dlifestyle.co.kr/", src: Insta },
        {
          name: "facebook",
          link: "https://www.facebook.com/burgerkingkorea",
          src: facebook,
        },
        {
          name: "X",
          link: "https://x.com/BurgerKing_KOR",
          src: snsx,
        },
        {
          name: "youtube",
          link: "https://www.youtube.com/@burgerking_korea",
          src: youtube,
        },
      ],
    },
  },

  banner: {
    list: [
      {
        id: 1,
        src: "/images/lifestyle/banner-test.png",
        alt: "lifestyle",
        title: "디라이프스타일키친",
        desc: "캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에",
        url: "/",
      },

      {
        id: 2,
        src: "/images/lifestyle/banner.png",
        alt: "lifestyle",
        title: "디라이프스타일키친",
        desc: "캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에",
        url: "/",
      },
      {
        id: 3,
        src: "/images/lifestyle/banner.png",
        alt: "lifestyle",
        title: "디라이프스타일키친",
        desc: "캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에",
        url: "/",
      },
    ],
  },
  lineBanner: {
    src: "/images/lifestyle/linebanner.png",
    alt: "lifestyle",
    title: "Enhancing your Work and Life in One Grove",
    desc: "지금, 원그로브에 일상의 가치를 새롭게 만나보세요!",
    url: "/",
  },
  listTitle: "Walk, shop, eat and drink in One Grove",
};
export default function Detail() {
  const { id } = useParams();
  const [currentData, setCurrentData] = useState(null);

  useEffect(() => {
    if (id) {
      setCurrentData(data[id]);
    } else {
      setCurrentData(null);
    }
  }, [id]);

  return (
    <div>
      <div className="detail-wrap">
        <div className="w-full mx-auto px-5 xl:max-w-[1780px] box-border ">
          <h1 className="text-[32px] font-bold text-center xl:text-h2 ">
            {currentData?.title}
          </h1>
          <Editor data={currentData?.subTitle} />
        </div>

        <div className="relative w-full h-full max-h-[160px] mt-[60px] overflow-hidden xl:max-h-[600px] xl:mt-[150px] ">
          <Image
            src={currentData?.kvImg.pc.src}
            alt={currentData?.kvImg.pc.alt}
            width={1920}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-[40px] xl:mt-[140px]">
          <Editor data={currentData?.editor} />
        </div>
        <GridList data={currentData?.gridList} />
        <BrandInfo data={currentData?.brandInfo} />
      </div>
      <div className="mt-[60px] xl:mt-[160px]">
        <BottomList data={data.banner} title={data.listTitle} />
      </div>
      <div className="mt-[60px] xl:mt-[180px]">
        <LineBanner data={data.lineBanner} />
      </div>
    </div>
  );
}

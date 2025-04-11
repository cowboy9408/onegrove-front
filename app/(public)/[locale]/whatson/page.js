"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import ListCol3 from "@/app/components/common/ListCol3/page";
import swiperImg from "@images/whatson/swiper01.png";
import { Link } from "@/i18n/routing";

const whatsonData = {
  img: {
    src: "/images/whatson/whatson_bg.png",
    alt: "What’s On",
    title: "What’s On",
    subtitle:
      "원그로브에서 패션, 뷰티, 라이프스타일, 미식까지 누리는 고품격 쇼핑.\n 감각적인 브랜드와 미식 공간이 어우러진 색다른 이벤트와 특별한 프로모션을 확인해보세요.",
    MoSubtitle:
      "인기 브랜드가 모인 원그로브몰에서\n  라이프스타일을 즐겨보세요.\n 럭셔리 브랜드부터 트렌디한 스트리트 패션, 감각적인 액세서리까지 최신 스타일을 경험할 수 있습니다.",
  },

  swiper: {
    subTitle: "원그로브 인사이드",
    title: "서울에서 가장 젊고 활력\n 넘치는 땅, 마곡",
    description:
      "<도시의 승리>를 쓴 하버드대학교 경제학과 교수 에드워드 글레이저는 “인류 역사상 가장 위대한 발명품은 도시”라고 주장했습니다. 바퀴, 화약, 금속활자의 발명이 인류 문명에 큰 기여를 한 건 맞지만, 이 모든 배경에는 도시라는 종합 플랫폼이 있었기 때문이죠. ",
  },

  whatsonlist: {
    listTitle: "Event & Promotion",
    listSubTitle:
      "책장 너머 정원이 보이는 서재에서 일상이 특별해지는 경험을 누려보세요",
    list: [
      {
        id: 1,
        title: "컨버스 원그로브몰 입점",
        date: "2025. 05. 15 - 2025. 06. 30",
        img: "/images/whatson/testimg.png",
      },
    ],
  },

  lineBanner: {
    large: true,
    src: "/images/whatson/linebanner.png",
    alt: "whatson",
    title: "Enhancing your Work and in One Grove",
    desc: "지금, 원그로브에 일상의 가치를 새롭게 만나보세요!",
    url: "/",
  },
};

export default function WhatsonPage() {
  const pathname = usePathname();
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (pathname) {
      const desiredPath = pathname.match(/\/[^/]+$/);
      if (desiredPath) {
        setBasePath(desiredPath[0]);
      } else {
        setBasePath(pathname);
      }
      setIsReady(true);
    }
  }, [pathname]);

  return (
    <div className="mx-auto">
      <KeyVisual data={whatsonData} />
      {/*추후 스와이퍼 영역*/}
      <div className="w-full mt-[60px] mx-auto px-5 box-border xl:max-w-[1640px] xl:mt-[160px] group ">
        <div className="w-full flex justify-center flex-wrap gap-y-8 xl:items-center xl:gap-x-[72px] xl:gap-y-0 xl:">
          <div className="flex-auto aspect-[1042/720] overflow-hidden xl:flex-[0_1_65.125%]">
            <Image
              src={swiperImg}
              alt={"swiperImg"}
              width={1042}
              height={720}
              className="group-hover:scale-110  transition duration-500 ease-out w-full h-full object-cover"
            />
          </div>
          <div className="flex-auto xl:pr-[36px] box-border xl:flex-1">
            <p className=" text-themeGrey xl:text-body2 break-word">
              {whatsonData.swiper.subTitle}
            </p>
            <h3 className="mt-[2px] text-[20px] text-themeBlack break-word break-keep font-bold xl:text-[40px] whitespace-pre-line">
              {whatsonData.swiper.title}
            </h3>
            <p className="mt-4 text-[14px] leading-[150%] text-themeGrey xl:mt-8 xl:text-[28px] break-keep break-words">
              {whatsonData.swiper.description}
            </p>
            <Link
              href={"/"}
              className="mt-6 button-basic bg-themeWhite block xl:mt-8"
            >
              <span className="txt text-themeBlack ">Read More</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full mt-[60px] px-[20px] mx-auto xl:max-w-[1760px]  xl:mt-20 box-border">
        <h3 className="text-[20px] xl:text-title1 font-chap font-normal text-center text-themeBlack   ">
          {whatsonData?.whatsonlist?.listTitle}
        </h3>
        <p className="text-center text-themeGrey xl:text-[28px]">
          {whatsonData?.whatsonlist?.listSubTitle}
        </p>
        <div className="mt-[60px] mx-auto xl:mt-[80px]">
          <ListCol3 data={whatsonData?.whatsonlist?.list} path={basePath} />
        </div>
      </div>

      <div className="mt-[60px] xl:mt-[180px]">
        <LineBanner
          data={whatsonData?.lineBanner}
          large={whatsonData?.lineBanner?.large}
        />
      </div>
    </div>
  );
}

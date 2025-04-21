"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import ListCol3 from "@/app/components/common/ListCol3/page";
import { Link } from "@/i18n/routing";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "./style.scss";

const whatsonData = {
  flag: [
    { name: "All", active: true },
    { name: "Shop" },
    { name: "Eat & Drink" },
    { name: "Wellness" },
    { name: "Culture" },
    { name: "Kids" },
    { name: "Green" },
    { name: "Family" },
    { name: "Picnic" },
  ],
  img: {
    src: "/images/whatson/kv.png",
    alt: "What’s On",
    title: "What’s On",
    subtitle:
      "패션, 뷰티, 라이프스타일, 미식까지 원그로브에서 한 번에.\n" +
      "이곳에서만 열리는 색다른 이벤트와 특별한 프로모션을 확인해 보세요.",
    MoSubtitle:
      "인기 브랜드가 모인 원그로브몰에서\n  라이프스타일을 즐겨보세요.\n 럭셔리 브랜드부터 트렌디한 스트리트 패션, 감각적인 액세서리까지 최신 스타일을 경험할 수 있습니다.",
  },

  swiperData: [
    {
      id: "city",
      subTitle: "원그로브 인사이드",
      title: "도시에서 만나는 \n" + "유일한 숲",
      description:
        "서울의 서남부, 마곡에 위치한 원그로브(One Grove)는 국내 최대 규모의 오피스와 리테일, 풍부한 녹지를 아우르는 복합공간이에요. 연면적 약 9만 5천 평 규모의 업무시설, 약 4만 5천 평 규모의 판매시설로 구성되며 서울에서 세 번째로 큰 규모로 마곡의 랜드마크로 꼽히고 있어요.",
      img: "/images/whatson/swiper-img-01.png",
      url: "/whatson/details/3",
    },
    {
      id: "magoc",
      subTitle: "원그로브 인사이드",
      title: "서울에서 가장 젊고 활력\n 넘치는 땅, 마곡",
      description:
        "<도시의 승리>를 쓴 하버드대학교 경제학과 교수 에드워드 글레이저는 “인류 역사상 가장 위대한 발명품은 도시”라고 주장했습니다. 바퀴, 화약, 금속활자의 발명이 인류 문명에 큰 기여를 한 건 맞지만, 이 모든 배경에는 도시라는 종합 플랫폼이 있었기 때문이죠. ",
      img: "/images/whatson/swiper-img-02.png",
      url: "/whatson/details/2",
    },
  ],

  whatsonlist: {
    listTitle: "Event & Promotion",
    listSubTitle:
      "원그로브에서만 경험하실 수 있는 특별한 이벤트와 혜택을 모았어요.",
    list: [
      {
        id: 1,
        title:
          "불맛, 원그로브에 상륙. 버거는 굽는 겁니다. 오픈 기념, 버거킹 쿠폰도 드려요.",
        date: "2025. 05. 01 - 2025. 06. 30",
        img: "/images/whatson/list1.png",
      },
      {
        id: 2,
        title:
          "원그로브 근처에서 일하는 직장인이라면,디-라이프스타일 키친 상시 할인",
        date: "2025. 04. 25. - 2025. 12. 31",
        img: "/images/whatson/list2.png",
      },
      {
        id: 3,
        title:
          "60년 전통의 캐나디안 커피 하우스,팀홀튼을 신한카드 혜택으로 조금 더 가까이.",
        date: "2025. 05. 01 - 2025. 05. 11",
        img: "/images/whatson/list3.png",
      },
      {
        id: 4,
        title: "교보문고에서 특별한 선물을 준비했어요.지금, 미리 신청하세요.",
        date: "2025. 04. 25. - 2025. 05. 25.",
        img: "/images/whatson/list4.png",
      },
    ],
  },

  lineBanner: {
    src: "/images/main/linebanner.png",
    alt: "whatson",
    title: "Enhancing Your Work and Life in One Grove",
    desc: "지금, 원그로브에 일상의 가치를 새롭게 만나보세요!",
    url: "/about",
  },
};

export default function WhatsonPage() {
  const pathname = usePathname();
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);

  SwiperCore.use([Navigation, Scrollbar, Autoplay]);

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
    <div className="mx-auto whatson-inside">
      <KeyVisual data={whatsonData} />
      <div className="bg-white">
        {/*추후 스와이퍼 영역*/}
        <div className="w-full pt-[60px] mx-auto px-5 box-border xl:max-w-[1200px] xl:px-10 xl:pt-[160px] verflow-hidden ">
          <Swiper
            slidesPerView={1}
            navigation={true} // prev, next button
            spaceBetween={8}
            speed={600}
          >
            {whatsonData?.swiperData?.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="w-full flex justify-center flex-wrap gap-y-8 pb-[44px] xl:items-center xl:gap-x-[50px] xl:gap-y-0">
                  <div className="flex-auto aspect-[727/502] overflow-hidden xl:flex-[0_1_65.125%]">
                    <Image
                      src={slide?.img}
                      alt={"swiperImg"}
                      width={727}
                      height={502}
                      className=" w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-auto xl:pr-[36px] box-border xl:flex-1">
                    <p className="text-[12px] text-themeGrey xl:text-body5 break-word font-medium">
                      {slide?.subTitle}
                    </p>
                    <h3 className="mt-[2px] text-body3 text-themeBlack break-word break-keep font-bold xl:mt-1 xl:text-[28px] whitespace-pre-line">
                      {slide?.title}
                    </h3>
                    <p className="mt-4 text-[14px] leading-[150%] text-themeGrey xl:mt-6 xl:text-body3 break-keep break-words font-medium">
                      {slide?.description}
                    </p>
                    <Link
                      href={slide?.url}
                      className="mt-6 button-basic bg-themeWhite block xl:mt-8"
                    >
                      <span className="txt text-themeBlack ">Read More</span>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full mt-[60px] px-5 mx-auto xl:max-w-[1760px] xl:mt-[120px] box-border overflow-hidden">
          <h3 className="text-[20px] xl:text-title3 font-chap font-normal text-center text-themeBlack">
            {whatsonData?.whatsonlist?.listTitle}
          </h3>
          <p className="mt-1 text-center text-themeGrey82 xl:text-[22px] font-medium">
            {whatsonData?.whatsonlist?.listSubTitle}
          </p>

          <div
            className="flex items-center justify-start sm:justify-center gap-2.5 w-[calc(100%+40px)] -mx-5 px-5 mt-[18px] overflow-x-auto xl:gap-4 xl:mt-[32px] scrollbar-none xl:px-5 "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {whatsonData?.flag?.map((item, index) => (
              <div
                className={`w-fit flex items-center justify-center ${item?.active ? "bg-themeBlack  text-white border-none font-bold " : ""}  h-[30px] p-[6px_12px] border rounded border-themeBlack box-border  text-[12px] text-themeBlack xl:h-[37px] xl:p-[8px_16px] xl:text-[14px]`}
                key={index}
              >
                <p
                  className={`whitespace-nowrap ${item?.active ? "font-bold text-white" : ""}`}
                >
                  {item.name}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-[40px] mx-auto xl:mt-[56px] overflow-hidden xl:max-w-[1280px] xl:px-10 box-border">
            <ListCol3 data={whatsonData?.whatsonlist?.list} path={basePath} />
          </div>
        </div>

        <div className="mt-[60px] xl:mt-[120px]">
          <LineBanner
            data={whatsonData?.lineBanner}
            large={whatsonData?.lineBanner?.large}
          />
        </div>
      </div>
    </div>
  );
}

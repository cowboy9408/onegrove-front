"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import ListCol4 from "@/app/components/common/ListCol4/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";

const lifeStyleData = {
  flag: [
    { name: "All", active: true },
    { name: "Shop" },
    { name: "Eat & Drink" },
    { name: "Wellness" },
    { name: "Culture" },
  ],
  img: {
    src: "/images/lifestyle/kv.png",
    alt: "lifestyle",
    title: "LIFESTYLE",
    subtitle:
      "원그로브몰에서는 우리 삶에 자연스레 함께 하고 있는,\n" +
      "꼭 필요한 브랜드부터 트렌디하고 감각적인 리테일까지 모두 경험하실 수 있어요.",
    MoSubtitle:
      "원그로브몰에서는 우리 삶에 자연스레 함께 하고 있는,\n" +
      "꼭 필요한 브랜드부터 트렌디하고 감각적인 리테일까지\n" +
      "모두 경험하실 수 있어요.",
  },
  listTitle: "Walk, shop, eat and drink in One Grove",
  listSubTitle: "일도 산책도 쇼핑도 함께, 오직 원그로브에서",
  list: [
    {
      id: 1,
      title: "디라이프스타일키친",
      img: "/images/lifestyle/list-thumb-01.png",
      description: "젊음·건강·아름다움\n" + "디-라이프스타일 키친",
    },
    {
      id: 2,
      title: "버거킹",
      img: "/images/lifestyle/list-thumb-02.png",
      description: "고기를 직접 불에 구워,\n" + "가장 맛있는 햄버거",
    },
    {
      id: 3,
      title: "빕스",
      img: "/images/lifestyle/list-thumb-03.png",
      description: "프리미엄 스테이크 & 시즈널\n" + "샐러드 바",
    },
    {
      id: 4,
      title: "올리브영",
      img: "/images/lifestyle/list-thumb-04.png",
      description: "건강한 아름다움을\n" + "큐레이팅하는 브랜드",
    },
    {
      //5
      id: 7,
      title: "한와담",
      img: "/images/lifestyle/list-thumb-05.png",
      description: "한식의 맛과 멋을 담은\n 프리미엄 한우 다이닝",
    },
    {
      //6
      id: 5,
      title: "챔피언더블랙벨트",
      img: "/images/lifestyle/list-thumb-06.png",
      description: "와일드한 에너지가 가득한\n" + "어린이 놀이터",
    },
    {
      id: 6,
      title: "팀홀튼",
      img: "/images/lifestyle/list-thumb-07.png",
      description: "캐나디안 커피 하우스",
    },
    {
      id: 8,
      title: "교보문고",
      img: "/images/lifestyle/list-thumb-08.png",
      description: "사람은 책을 만들고,\n" + "책은 사람을 만든다.",
    },
  ],
  banner: {
    list: [
      {
        id: 1,
        flag: "Event & Promotion",
        src: "/images/banner/lg_burgerking.png",
        alt: "lifestyle",
        title: "버거킹, 오픈 기념 쿠폰을 드려요",
        desc: "불맛, 드디어 원그로브에 상륙. 버거는 굽는 겁니다.",
        url: "/whatson/1",
      },

      {
        id: 2,
        flag: "Event & Promotion",
        src: "/images/banner/lg_timhorten.png",
        alt: "lifestyle",
        title: "팀홀튼, 신한카드 혜택으로 조금 더 가까이",
        desc: "신한카드 제휴, 도넛 할인 쿠폰을 드려요.",
        url: "/whatson/3",
      },
    ],
  },
  lineBanner: {
    src: "/images/main/linebanner.png",
    alt: "lifestyle",
    title: "Enhancing Your Work and Life in One Grove",
    desc: "지금, 원그로브에 일상의 가치를 새롭게 만나보세요!",
    url: "/about",
  },
};

export default function LifeStylePage() {
  const pathname = usePathname(); // usePathname 직접 사용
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

  // 데이터와 경로 준비 확인
  // if (
  //   !isReady ||
  //   !lifeStyleData ||
  //   !lifeStyleData.list ||
  //   !Array.isArray(lifeStyleData.list)
  // ) {
  //   return <div>Loading...</div>;}

  return (
    <div className="mx-auto">
      <KeyVisual data={lifeStyleData} />
      <div className="bg-white">
        <div className="w-full pt-[60px] xl:pt-[120px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
          <h3 className="text-[20px] xl:text-[32px] leading-[130%] xl:leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px]">
            {lifeStyleData.listTitle}
          </h3>
          <p className="text-themeGray82 text-center xl:text-[22px]">
            {lifeStyleData.listSubTitle}
          </p>
          <div
            className="flex overflow-x-auto items-center justify-start sm:justify-center gap-2.5 px-[20px] xl:px-0 mt-[16px] xl:gap-[16px] xl:mt-[32px] scrollbar-none "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {lifeStyleData?.flag?.map((item, index) => (
              <div
                className={`w-fit flex items-center justify-center ${item?.active ? "bg-themeBlack font-bold text-white border-none" : ""}
                h-[30px] p-[6px_12px] border rounded border-themeBlack box-border  text-[12px] text-themeBlack xl:h-[37px] xl:p-[8px_16px] xl:text-[14px]`}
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
          <div className="mt-[40px] mx-[20px] xl:mx-auto xl:mt-[56px]">
            <ListCol4 data={lifeStyleData.list} path={basePath} />
          </div>
        </div>
        <div className="mt-[78px] xl:mt-[180px]">
          <BottomList
            data={lifeStyleData.banner}
            title={lifeStyleData.listTitle}
          />
        </div>
        <div className="mt-[60px] xl:mt-[120px]">
          <LineBanner data={lifeStyleData.lineBanner} />
        </div>
      </div>
    </div>
  );
}

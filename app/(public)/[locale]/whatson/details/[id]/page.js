"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import Editor from "@/app/components/lifestyle/detail/editor/editor";
import BottomList from "@/app/components/common/BottomList/bottomList";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "../../style.scss";

const data = {
  kyobo: {
    tag: "원그로브 인사이드",
    title: "교보문고가 6년 만에 새 서점을 엽니다",
    date: "2025. 04. 21",
    image1: {
      src: "/images/whatson/detail/kyobo/img_kyobo1.png",
      caption:
        "사람과 책이 만드는 특별한 숲, 교보문고가 원그로브에 옵니다. (이미지 제공: 교보문고)",
    },
    image2: {
      src1: "/images/whatson/detail/kyobo/img_kyobo21.png",
      caption1: "BOOKSCAPE: 책과 사람이 만드는 풍경 (이미지 제공: 교보문고)",
      src2: "/images/whatson/detail/kyobo/img_kyobo22.png",
      caption2:
        "원그로브, 사람과 책이 만드는 특별한 숲 (이미지 제공: 교보문고)",
    },
    slideData: [
      {
        src: "/images/whatson/detail/kyobo/img_slide1_1.png",
        alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
      },
      {
        src: "/images/whatson/detail/kyobo/img_slide1_2.png",
        alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
      },
      {
        src: "/images/whatson/detail/kyobo/img_slide1_3.png",
        alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
      },
    ],
    editor: (
      <>
        <h3 class="text-themeGrey">“사람은 책을 만들고, 책은 사람을 만든다”</h3>
        <br />
        <p>
          컬러TV가 처음 등장하고, 세계 최초 우주 왕복선 콜럼비아호가 발사되는 등
          사회 경제적으로 급성장하던 1980년대 초반, 교보문고는 ‘사람은 책을
          만들고 책은 사람을 만든다’는 신용호 창립자의 철학을 바탕으로 광화문에
          단일층 최대 규모로 첫 서점을 열었습니다.
        </p>
        <br />
        <p>교보문고의 창립 이념은 크게 3가지입니다.</p>
        <br />
        <p>
          1. 국민교육 진흥의 실천적 구현
          <br />
          2. 독서인구 저변 확대를 통한 국민정신문화 향상
          <br />
          3. 사회교육적 기능을 살린 문화공간 창출
        </p>
        <br />
        <p>
          단어 하나하나가 묵직하게 들릴 수 있지만, 1981년 광화문점을 개점한 이래
          40여 년 동안 교보문고가 걸어온 발자취를 보면 이를 잘 구현하는 걸로
          보입니다. 책 읽는 행위 자체를 새로운 트렌드로 해석한 ‘텍스트힙’이 요즘
          화두가 되는가 하면, 교보문고에서 전개하는 캠페인을 중심으로 책의
          사회적 가치가 재조명되고 있기도 하니까요.
        </p>
      </>
    ),
    logoImage: "/images/whatson/detail/kyobo/img_pattern.png",
    brandBanner: {
      banner: {
        img: "/images/whatson/detail/kyobo/brandBanner.png",
        moImg: "/images/whatson/detail/02/mo.png",
        title: "Enhancing Your Work and Life in One Grove",
        desc: `일과 삶이 분리되지 않고 자연스럽게 연결되는 원그로브`,
        url: "/lifestyle/1",
        button: "Plan your visit",
      },
    },
  },

  magoc: {
    tag: "원그로브 인사이드",
    title: "교보문고가 6년 만에 새 서점을 엽니다",
    date: "2025. 04. 21",
    image1: {
      src: "/images/whatson/detail/kyobo/img_kyobo1.png",
      caption:
        "사람과 책이 만드는 특별한 숲, 교보문고가 원그로브에 옵니다. (이미지 제공: 교보문고)",
    },
    image2: {
      src1: "/images/whatson/detail/kyobo/img_kyobo21.png",
      caption1: "BOOKSCAPE: 책과 사람이 만드는 풍경 (이미지 제공: 교보문고)",
      src2: "/images/whatson/detail/kyobo/img_kyobo22.png",
      caption2:
        "원그로브, 사람과 책이 만드는 특별한 숲 (이미지 제공: 교보문고)",
    },
    slideData: [
      {
        src: "/images/whatson/detail/kyobo/img_slide1_1.png",
        alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
      },
      {
        src: "/images/whatson/detail/kyobo/img_slide1_2.png",
        alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
      },
      {
        src: "/images/whatson/detail/kyobo/img_slide1_3.png",
        alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
      },
    ],
    editor: `<h3 class="">“사람은 책을 만들고, 책은 사람을 만든다”</h3><br />
<p>컬러TV가 처음 등장하고, 세계 최초 우주 왕복선 콜럼비아호가 발사되는 등 사회 경제적으로 급성장하던 1980년대 초반, 교보문고는 ‘사람은 책을 만들고 책은 사람을 만든다’는 신용호 창립자의 철학을 바탕으로 광화문에 단일층 최대 규모로 첫 서점을 열었습니다.</p><br />
<p>교보문고의 창립 이념은 크게 3가지입니다.</p><br />
<p>1. 국민교육 진흥의 실천적 구현<br />
2. 독서인구 저변 확대를 통한 국민정신문화 향상<br />
3. 사회교육적 기능을 살린 문화공간 창출</p><br />
<p>단어 하나하나가 묵직하게 들릴 수 있지만, 1981년 광화문점을 개점한 이래 40여 년 동안 교보문고가 걸어온 발자취를 보면 이를 잘 구현하는 걸로 보입니다. 책 읽는 행위 자체를 새로운 트렌드로 해석한 ‘텍스트힙’이 요즘 화두가 되는가 하면, 교보문고에서 전개하는 캠페인을 중심으로 책의 사회적 가치가 재조명되고 있기도 하니까요.</p>`,
    logoImage: "/images/whatson/detail/kyobo/img_pattern.png",
    brandBanner: {
      banner: {
        img: "/images/whatson/detail/kyobo/brandBanner.png",
        moImg: "/images/whatson/detail/02/mo.png",
        title: "Enhancing Your Work and Life in One Grove",
        desc: `일과 삶이 분리되지 않고 자연스럽게 연결되는 원그로브`,
        url: "/lifestyle/1",
        button: "Plan your visit",
      },
    },
  },
};

const listData = {
  title: "Walk, shop, eat and drink in One Grove",
  list: [
    {
      id: 1,
      flag: "Event & Promotion",
      src: "/images/banner/burgerking.png",
      alt: "lifestyle",
      title: "버거킹, 오픈 기념 쿠폰을 드려요",
      desc: "불맛, 드디어 원그로브에 상륙. 버거는 굽는 겁니다.",
      url: "/whatson/1",
    },
    {
      id: 2,
      flag: "Event & Promotion",
      src: "/images/banner/timhorton.png",
      alt: "lifestyle",
      title: "팀홀튼, 신한카드 혜택으로 조금 더 가까이",
      desc: "신한카드 제휴, 도넛 할인 쿠폰을 드려요.",
      url: "/whatson/3",
    },
    {
      id: 3,
      flag: "Event & Promotion",
      src: "/images/banner/kyobobook.png",
      alt: "lifestyle",
      title: "교보문고에서 마련한 선물이 도착합니다",
      desc: "책이 머무는 자리에서, 선착순 증정.",
      url: "/whatson/4",
    },
  ],
};

export default function TestDetail() {
  SwiperCore.use([Navigation, Scrollbar, Autoplay]);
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
    <div className="mt-[160px] xl:mt-[260px] overflow-hidden">
      <div className="whatson-detail detail-wrap xl:pb-[80px] box-border">
        <div className="h-full relative xl:w-full xl:max-w-[1090px] mx-[20px] xl:mx-auto">
          <div className=" w-full box-border">
            <h3 className="text-themeGrey text-body5 font-medium xl:text-[30px]">
              {currentData?.tag}
            </h3>
            <h1 className="mt-[4px] text-title3 font-bold text-black break-words break-keep xl:text-h2">
              {currentData?.title}
            </h1>
            <p className="mt-[6px] text-[12px] text-[#666] font-normal xl:mt-[14px] xl:text-[24px] opacity-80">
              {currentData?.date}
            </p>
          </div>
        </div>

        <div
          className="mt-[60px] mx-auto xl:mt-[120px] w-full box-border bg-[url(/images/whatson/detail/kyobo/img_pattern.png)] bg-center bg-no-repeat bg-size-[100%_auto] xl:bg-size-[100%_123px]"
          style={{
            backgroundImage: `url(${currentData?.logoImage})`,
            backgroundSize: "100% 123px",
          }}
        >
          <div className="block mx-auto max-w-[1920px] w-full h-auto xl:w-auto xl:h-[124px] overflow:hidden bg-white">
            <Image
              src={currentData?.logoImage}
              alt={"img"}
              width={1920}
              height={123}
              className="block mx-auto max-w-full w-full h-auto xl:w-auto xl:h-[124px] xl:object-cover"
            />
          </div>
        </div>

        {/* 이미지 1개인 경우 캡션 */}
        <div className="w-auto mx-[20px] xl:mx-auto mt-[60px] xl:max-w-[1720px] xl:mt-[120px]">
          <Image
            src={currentData?.image1?.src}
            alt={"img"}
            width={1720}
            height={1080}
            className="w-fill h-auto block"
          />
          <p className="text-[#666] text-[12px] xl:text-[24px] font-normal mt-[6px] xl:mt-[28px] leading-[150%]">
            {currentData?.image1?.caption}
          </p>
        </div>

        {/* 텍스트 영역 */}
        <div className="w-full mx-auto mt-[60px] xl:max-w-[1320px] box-border xl:mt-[120px]">
          <div className="max-w-[calc(100%-80px)] xl:mt-[140px]  xl:max-w-[1120px] mx-auto">
            <Editor data={currentData?.editor} />
          </div>
        </div>

        {/* 슬라이드 영역 */}
        <div className="w-full mx-[20px] xl:mx-auto mt-[60px] xl:max-w-[1720px] xl:mt-[120px]">
          <Swiper
            loop={true} // 슬라이드 루프
            spaceBetween={8} // 슬라이스 사이 간격
            slidesPerView={"auto"}
            navigation={true} // prev, next button
            speed={600}
            // autoplay={{
            //   delay: 2500,
            //   disableOnInteraction: true, // 사용자 상호작용시 슬라이더 일시 정지 비활성
            // }}
            breakpoints={{
              1280: {
                spaceBetween: 30,
              },
            }}
          >
            {currentData?.slideData.map((slide, index) => (
              <SwiperSlide key={index} className="!w-[280px] xl:!w-[1200px]">
                <div className="overflow-hidden">
                  <Image
                    src={slide?.src}
                    width={1200}
                    height={600}
                    className="w-[280px] xl:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                    alt={""}
                  />
                </div>
                <p className="text-[#666] text-[12px] xl:text-[24px] font-normal mt-[6px] xl:mt-[28px] leading-[150%]">
                  {slide.caption}
                </p>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* 이미지 2개인 경우 캡션 */}
        <div className="flex flex-row gap-[12px] w-auto mx-[20px] xl:mx-auto mt-[60px] xl:max-w-[1720px] xl:mt-[120px]">
          <div>
            <Image
              src={currentData?.image2?.src1}
              alt={"img"}
              width={1720}
              height={1080}
              className="w-fill h-auto block"
            />
            <p className="text-[#666] text-[12px] xl:text-[24px] font-normal mt-[6px] xl:mt-[28px] leading-[150%]">
              {currentData?.image2?.caption1}
            </p>
          </div>
          <div>
            <Image
              src={currentData?.image2?.src2}
              alt={"img"}
              width={1720}
              height={1080}
              className="w-fill h-auto block"
            />
            <p className="text-[#666] text-[12px] xl:text-[24px] font-normal mt-[6px] xl:mt-[28px] leading-[150%]">
              {currentData?.image2?.caption2}
            </p>
          </div>
        </div>

        <div
          className="mt-[60px] mx-auto xl:mt-[120px] w-full box-border bg-[url(/images/whatson/detail/kyobo/img_pattern.png)] bg-center bg-no-repeat bg-size-[100%_auto] xl:bg-size-[100%_123px]"
          style={{
            backgroundImage: `url(${currentData?.logoImage})`,
            backgroundSize: "100% 123px",
          }}
        >
          <div className="block mx-auto max-w-[1920px] w-full h-auto xl:w-auto xl:h-[124px] overflow:hidden bg-white">
            <Image
              src={currentData?.logoImage}
              alt={"img"}
              width={1920}
              height={123}
              className="block mx-auto max-w-full w-full h-auto xl:w-auto xl:h-[124px] xl:object-cover"
            />
          </div>
        </div>
      </div>
      <div className="mt-[120px]">
        <BottomList data={listData} title={listData?.listTitle} />
      </div>
      {currentData?.brandBanner?.banner && (
        <div className="relative flex items-center justify-center mt-[60px] flex-col w-full h-auto px-5 py-[40px] box-border xl:h-[544px] xl:mt-[140px] xl:gap-[40px] overflow-hidden">
          <div className="flex flex-col xl:left-[100px] xl:bottom-[80px] z-10">
            <p className="font-chap text-body5 font-normal text-white xl:text-title1">
              {currentData?.brandBanner?.banner.title}
            </p>
            <p className="mt-2 text-white whitespace-pre-line xl:mt-2.5 text-[0.75rem] xl:text-[28px] xl:font-medium xl:line-clamp-[1.65] text-center">
              {currentData?.brandBanner.banner.desc}
            </p>
          </div>
          <Link
            href={currentData?.brandBanner.banner.url}
            className="mt-5 button-basic bg-themeLGrey z-10 xl:mt-0"
          >
            <p className="txt leading-[18px]">
              {currentData?.brandBanner.banner.button}
            </p>
          </Link>
          <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src={currentData?.brandBanner?.banner?.img}
              alt={"img"}
              width={1920}
              height={544}
              className="w-full h-full object-cover block"
            />
          </div>
        </div>
      )}
    </div>
  );
}

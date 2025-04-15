"use client";

import { Link } from "@/i18n/routing";
import { useParams } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import Editor from "@/app/components/lifestyle/detail/editor/editor";
import BottomList from "@/app/components/common/BottomList/bottomList";

const data = {
  1: {
    title: "오픈 기념, 버거킹 쿠폰을 드려요",
    date: "2025. 05. 15. - 2025. 06. 30.",
    kvImg: {
      pc: { src: "/images/whatson/detail/01/pc.png", alt: "pc" },
      mo: { src: "/images/whatson/detail/01/mo.png", alt: "mo" },
    },
    editor: `<h3 class="">고기를 직접 불에 구워, 가장 맛있는 햄버거</h3>
<p>불맛 나는 버거킹, 드디어 마곡 원그로브에 상륙. 버거는 굽는 겁니다.
<br/>
프리미엄 QSR(Quick Service Restaurant) 브랜드로 자리매김한 버거킹을 원그로브에서 만나보세요.<br/><br/>
1984년 종로점을 오픈하며 한국에 진출한 이래, 현재 전국에서 515개 매장을 운영 중인 버거킹은 좋은 품질의 제품(Quality), 친절한 서비스(Service), 청결한 매장(Cleanliness)을 약속합니다.<br/>
<br/>
더욱 풍성하고 맛있는 제품과 정성을 다하는 고객 서비스로 여러분께 더욱 가까이 다가가도록 하겠습니다.<br/><br/>현재 버거킹 마곡원그로브몰점 오픈 기념 이벤트가 진행 중이에요.<br/><br/>
<strong>오픈 기념, 쿠폰 증정!</strong>모든 고객에게 갈릭불고기와퍼 콤보 쿠폰 증정! (9,600원 → 5,500원) <br/>
<br/><strong>18,000원 이상 구매하셨다면,</strong>버거킹 복조리보냉에코백을 드려요.<br/><br/>
<strong>마곡원그로브몰점 방문 인증 후기 이벤트</strong>
신규 매장을 방문하고 인증 후기를 남겨주세요.<br/>자세한 내용은  <a href='https://event.burgerking.co.kr/shop/250201/pc/tt.html' target="_blank" style="text-decoration: underline">
         <span>버거킹의 이벤트 페이지</span>
        </a>를 참고해 주세요.</p>
`,
    img: "/images/whatson/detail/01/img01.png",
    listData: {
      listTitle: "Walk, shop, eat and drink in One Grove",
      list: [
        {
          id: 1,
          flag: "Event & Promotion",
          src: "/images/banner/bottom-banner-1.png",
          alt: "lifestyle",
          title: "팀홀튼, 신한카드 혜택으로 조금 더 가까이",
          desc: "신한카드 제휴, 도넛 할인 쿠폰을 드려요.",
          url: "/whatson/3",
        },

        {
          id: 2,
          flag: "Event & Promotion",
          src: "/images/banner/bottom-banner-2.png",
          alt: "lifestyle",
          title: "디-라이프스타일 키친을 자주 즐기는 방법",
          desc: "원그로브 입주사 및 인근 회사원이라면 주목해주세요.",
          url: "/whatson/2",
        },
        {
          id: 3,
          flag: "Event & Promotion",
          src: "/images/banner/bottom-banner-3.png",
          alt: "lifestyle",
          title: "교보문고에서 마련한 선물이 도착합니다",
          desc: "책이 머무는 자리에서, 선착순 증정.",
          url: "/whatson/4",
        },
      ],
    },
  },
};

const brandBanner = {
  banner: {
    img: "/images/whatson/banner/burgerking.png",
    title: "버거킹",
    desc: `“고기를 직접 불에 구워, 가장 맛있는 햄버거” \n 프리미엄 QSR(Quick Service Restaurant)로 자리매김한 햄버거 브랜드`,
    url: "lifestyle/1",
  },
};

export default function Detail() {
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
    <div className="xl:mt-[200px]">
      <div className="whatson-detail detail-wrap xl:pb-[120px] box-border">
        <div className="h-full relative xl:w-full xl:max-h-[540px]">
          <div className=" w-full box-border text-center">
            <h1 className=" px-5 text-[32px] font-bold text-center text-black break-words break-keep xl:text-h2">
              {currentData?.title}
            </h1>
            <p className="text-black font-normal xl:mt-[14px] xl:text-[24px]">
              {currentData?.date}
            </p>
          </div>
        </div>
        <div className="mt-[32px] mx-auto xl:mt-[60px] w-fit px-5 box-border">
          <Image src={currentData?.img} alt={"img"} width={1280} height={715} />
        </div>

        <div className="w-full mx-auto mt-[60px] xl:max-w-[1320px] box-border xl:mt-[120px]">
          <div className="xl:mt-[140px]">
            <Editor data={currentData?.editor} />
          </div>
        </div>
      </div>
      <div className="mt-[120px]">
        <BottomList
          data={currentData?.listData}
          title={currentData?.listData?.listTitle}
        />
      </div>
      {brandBanner?.banner && (
        <div className="relative flex items-start justify-end  mt-[60px]  flex-col w-full h-[400px] px-5 pb-[40px] box-border xl:flex-row xl:justify-between xl:items-end xl:h-[544px] xl:mt-[140px]  xl:pb-[80px] ">
          <div className="flex flex-col xl:left-[100px] xl:bottom-[80px]  z-10">
            <p className="font-bold text-white xl:text-[64px]">
              {brandBanner?.banner.title}
            </p>
            <p className="text-white whitespace-pre-line xl:mt-2.5 xl:text-[22px] xl:line-clamp-[1.65] ">
              {brandBanner.banner.desc}
            </p>
          </div>
          <Link
            href={brandBanner.banner.url}
            className="mt-5 button-basic bg-themeLGrey z-10 xl:mt-0"
          >
            <p className="txt leading-[18px]">브랜드 자세히 보기</p>
          </Link>
          <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src={brandBanner?.banner?.img}
              alt={"img"}
              width={1920}
              height={544}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}

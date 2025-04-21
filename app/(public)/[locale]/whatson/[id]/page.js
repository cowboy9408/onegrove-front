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
<br/>
<p>불맛 나는 버거킹, 드디어 마곡 원그로브에 상륙. 버거는 굽는 겁니다.
<br/><br/>
프리미엄 QSR(Quick Service Restaurant) 브랜드로 자리매김한 버거킹을 원그로브에서 만나보세요.<br/><br/>
1984년 종로점을 오픈하며 한국에 진출한 이래, 현재 전국에서 515개 매장을 운영 중인 버거킹은 좋은 품질의 제품(Quality), 친절한 서비스(Service), 청결한 매장(Cleanliness)을 약속합니다.<br/>
<br/>
더욱 풍성하고 맛있는 제품과 정성을 다하는 고객 서비스로 여러분께 더욱 가까이 다가가도록 하겠습니다.<br/><br/>현재 버거킹 마곡원그로브몰점 오픈 기념 이벤트가 진행 중이에요.<br/><br/>
<strong>오픈 기념, 쿠폰 증정!</strong>모든 고객에게 갈릭불고기와퍼 콤보 쿠폰 증정! (<span style="text-decoration: line-through">9,600원</span> → 5,500원) <br/>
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
          src: "/images/banner/timhorton.png",
          alt: "lifestyle",
          title: "팀홀튼, 신한카드 혜택으로 조금 더 가까이",
          desc: "신한카드 제휴, 도넛 할인 쿠폰을 드려요.",
          url: "/whatson/3",
        },

        {
          id: 2,
          flag: "Event & Promotion",
          src: "/images/banner/thelifestyle.png",
          alt: "lifestyle",
          title: "디-라이프스타일 키친을 자주 즐기는 방법",
          desc: "원그로브 입주사 및 인근 회사원이라면 주목해주세요.",
          url: "/whatson/2",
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
    },
    brandBanner: {
      banner: {
        img: "/images/whatson/detail/01/pc-img.png",
        moImg: "/images/whatson/detail/01/mo-img.png",
        title: "버거킹",
        desc: `“고기를 직접 불에 구워, 가장 맛있는 햄버거” \n 프리미엄 QSR(Quick Service Restaurant)로 자리매김한 햄버거 브랜드`,
        url: "/lifestyle/2",
      },
    },
  },
  2: {
    title: "디-라이프스타일 키친을 자주 즐기는 방법",
    date: "2025. 05. 15. - 2025. 06. 30.",
    editor: `<h3 class="">젊음·건강·아름다움 디-라이프스타일 키친</h3><br>
<p>설탕 0%의 저탄고지 식단, 지중해 식단, 파이토케미컬 식단의 디-라이프스타일 키친. 디-라이프스타일 키친에서 남프랑스의 달콤한 삶과 쉼을 경험하세요.<br><br>
  디-라이프스타일 키친에서 현재 오픈 기념, 풍성한 프로모션을 준비 중이에요.<br/><br/>
  <strong>원그로브 입주사 및 마곡 인근 회사원이신가요? (상시 할인)</strong>
  원그로브 입주사라면 상시 15% 할인, 마곡 인근에서 일하는 직장인이라면 상시 10%를 할인해 드립니다. (사원증 또는 명함 제시 필요, 할인율은 추후 공지 후 변동될 수 있습니다.)<br/>
<br/>
  <strong>최근 트레이더스 홀세일 클럽 마곡점 또는 서울식물원에 다녀오셨나요? (상시 할인)</strong>
  트레이더스 홀세일 클럽 마곡점 또는 서울식물원 방문 영수증이나 티켓을 보여주시면 상시 5% 할인해 드려요.
<br/><br/>
  <strong>5월 황금 연휴, 남프랑스 식탁에서의 식전 아페로 프로모션 안내 (5/3 토 ~ 5/6 화)</strong>
  문을 열면 남프랑스가 그대로! 남프랑스로 여행 온 것 같은 화사한 레스토랑에서 남프랑스의 식문화를 즐겨보세요. 아페로는 프랑스에서 식사 전, 식욕을 돋우는 술을 간단하게 마시는 풍습을 뜻해요. SNS 또는 영수증 리뷰 업로드시, 각 테이블당 주류 혹은 무알콜 주류를 1잔씩 무료로 드려요.</p>
`,
    img: "/images/whatson/detail/02/img01.png",
    listData: {
      listTitle: "Walk, shop, eat and drink in One Grove",
      list: [
        {
          id: 1,
          flag: "Event & Promotion",
          src: "/images/banner/timhorton.png",
          alt: "lifestyle",
          title: "팀홀튼, 신한카드 혜택으로 조금 더 가까이",
          desc: "신한카드 제휴, 도넛 할인 쿠폰을 드려요.",
          url: "/whatson/3",
        },

        {
          id: 2,
          flag: "Event & Promotion",
          src: "/images/banner/burgerking.png",
          alt: "lifestyle",
          title: "버거킹, 오픈 기념 쿠폰을 드려요",
          desc: "불맛, 드디어 원그로브에 상륙. 버거는 굽는 겁니다.",
          url: "/whatson/1",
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
    },
    brandBanner: {
      banner: {
        img: "/images/whatson/detail/02/pc.png",
        moImg: "/images/whatson/detail/02/mo.png",
        title: "디-라이프스타일 키친",
        desc: `“젊음·건강·아름다움” \n설탕 0%의 저탄고지 식단, 지중해 식단, 파이토케미컬 식단의 키친`,
        url: "/lifestyle/1",
      },
    },
  },
  3: {
    title: "팀홀튼, 신한카드 혜택으로 조금 더 가까이",
    date: "2025. 05. 15. - 2025. 06. 30.",
    editor: `<h3 class="">60년 동안 사랑받는 캐나디안 커피 하우스, 팀홀튼</h3><br>
<p>팀홀튼을 원그로브에서 만나보세요.<br/><br/>캐나다 국민 커피 팀홀튼이 지난 3월 27일 원그로브에 새롭게 매장을 오픈했어요. 이제는 원그로브에서도 팀홀튼의 커피뿐 아니라 따뜻한 멜트 샌드위치, 달콤한 허니 크룰러 등 시그니처 메뉴를 맛보실 수 있어요.<br/><br/>혹시 신한카드를 쓰고 계신다면, 원그로브 주변을 걷다가 팀홀튼을 찾아주세요.<br/><br/>현재 신한카드 제휴 허니글레이즈드 도넛을 100원에 맛보실 수 있는 쿠폰 증정 이벤트가 진행 중이에요. 인근 커피숍에서 신한카드로 구매한 적이 있는 고객 총 3,500명을 대상 MMS 안내 문자가 발송될 예정이에요. 쿠폰 증정 이벤트는 현장 여건에 따라 변경되거나 조기 소진될 수 있습니다.
</p>
`,
    img: "/images/whatson/detail/03/img01.png",
    listData: {
      listTitle: "Walk, shop, eat and drink in One Grove",
      list: [
        {
          id: 1,
          flag: "Event & Promotion",
          src: "/images/banner/thelifestyle.png",
          alt: "lifestyle",
          title: "디-라이프스타일 키친을 자주 즐기는 방법",
          desc: "원그로브 입주사 및 인근 회사원이라면 주목해주세요.",
          url: "/whatson/2",
        },

        {
          id: 2,
          flag: "Event & Promotion",
          src: "/images/banner/burgerking.png",
          alt: "lifestyle",
          title: "버거킹, 오픈 기념 쿠폰을 드려요",
          desc: "불맛, 드디어 원그로브에 상륙. 버거는 굽는 겁니다.",
          url: "/whatson/1",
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
    },
    brandBanner: {
      banner: {
        img: "/images/whatson/detail/03/pc.png",
        moImg: "/images/whatson/detail/03/mo.png",
        title: "팀홀튼",
        desc: `“캐나디안 커피 하우스”\n 60여 년의 시간 동안 캐나다인과 함께한 캐나다의 커피와 문화를 대표하는 카페 브랜드`,
        url: "/lifestyle/6",
      },
    },
  },
  4: {
    title: "교보문고가 원그로브에 문을 엽니다",
    date: "2025. 05. 15. - 2025. 06. 30.",
    editor: `<h3 class="">교보문고에서 특별한 선물을 준비했어요<br/>지금, 미리 신청하세요</h3><br>
<p>
  “사람은 책을 만들고, 책은 사람을 만든다.”<br/>
  교보문고는 한국 최대의 서점 브랜드로 1981년 ‘사람은 책을 만들고 책은 사람을 만든다’는 故 신용호 창립자의 철학을 바탕으로 광화문에 첫 문을 열었습니다. ‘국민교육 진흥의 실천적 구현’, ‘독서인구 저변 확대를 통한 국민정신문화 향상’, ‘사회교육적 기능을 살린 문화공간 창출’이라는 창립 이념을 토대로 단일층 최대 규모의 광화문점을 개점한 이래, 대한민국의 지식과 문화의 상징으로 자리 잡아왔습니다.  6년 만에 새로 문을 여는 교보문고 원그로브점으로 초대합니다.<br/><br/>사전신청 해주신 1,000분의 고객들에게 교보문고 원그로브점 오픈 기념, 특별한 선물을 드립니다. 교보문고 홈페이지 로그인 후, 이벤트 페이지에서 응모하실 수 있어요.<br/><br/>교보문고 원그로브점 오픈 기프트는 4월 25일, 교보문고 원그로브점 오픈 이후 5월 25일까지 받아가실 수 있어요.<br/><br/>보다 자세한 내용은
  <a href="https://event.kyobobook.co.kr/detail/231668" target="_blank" style="text-decoration: underline"><span>교보문고의 이벤트 페이지</span></a>를 참고해주세요.
</p>
`,
    img: "/images/whatson/detail/04/img01.png",
    listData: {
      listTitle: "Walk, shop, eat and drink in One Grove",
      list: [
        {
          id: 1,
          flag: "Event & Promotion",
          src: "/images/banner/timhorton.png",
          alt: "lifestyle",
          title: "팀홀튼, 신한카드 혜택으로 조금 더 가까이",
          desc: "신한카드 제휴, 도넛 할인 쿠폰을 드려요.",
          url: "/whatson/3",
        },

        {
          id: 2,
          flag: "Event & Promotion",
          src: "/images/banner/burgerking.png",
          alt: "lifestyle",
          title: "버거킹, 오픈 기념 쿠폰을 드려요",
          desc: "불맛, 드디어 원그로브에 상륙. 버거는 굽는 겁니다.",
          url: "/whatson/1",
        },
        {
          id: 3,
          flag: "Event & Promotion",
          src: "/images/banner/thelifestyle.png",
          alt: "lifestyle",
          title: "디-라이프스타일 키친을 자주 즐기는 방법",
          desc: "원그로브 입주사 및 인근 회사원이라면 주목해주세요.",
          url: "/whatson/2",
        },
      ],
    },
    brandBanner: {
      banner: {
        img: "/images/whatson/detail/04/pc.png",
        moImg: "/images/whatson/detail/04/mo.png",
        title: "교보문고",
        desc: `“사람은 책을 만들고, 책은 사람을 만든다.” \n 한국 최대의 서점 브랜드`,
        url: "/lifestyle/8",
      },
    },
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

  if (!currentData || !currentData.img) {
    return <div></div>;
  }

  return (
    <div className="mt-[110px] xl:mt-[200px] ">
      <div className="whatson-detail detail-wrap pb-[120px] box-border">
        <div className="h-full relative xl:w-full xl:max-h-[540px]">
          <div className=" w-full box-border text-center">
            <h1 className=" px-5 text-[32px] font-bold text-center text-black break-words break-keep xl:text-h3">
              {currentData?.title}
            </h1>
            <p className="mt-[6px] text-[12px] text-black font-normal xl:mt-2.5 xl:text-[16px]">
              {currentData?.date}
            </p>
          </div>
        </div>
        <div className="w-full mt-[60px] mx-auto xl:mt-[80px] px-5 box-border xl:w-[1280px] xl:px-[100px]">
          <Image
            src={currentData?.img}
            alt={"img"}
            width={1080}
            height={715}
            className="xl:w-fit w-full"
          />
        </div>

        <div className="w-full mx-auto mt-[60px] px-10 xl:max-w-[1280px] box-border xl:mt-[80px]">
          <div className="w-full xl:max-w-[980px] xl:px-10 xl:mt-[80px] mx-auto">
            <Editor data={currentData?.editor} />
          </div>
        </div>
      </div>
      <div className="">
        <BottomList
          data={currentData?.listData}
          title={currentData?.listData?.listTitle}
        />
      </div>
      {currentData?.brandBanner?.banner && (
        <div className="relative flex items-start justify-end  mt-[60px]  flex-col w-full h-[400px] px-5 pb-[40px] box-border xl:flex-row xl:justify-between xl:items-end xl:h-[380px] xl:mt-[120px] xl:px-[80px] xl:pb-[60px] ">
          <div className="flex flex-col xl:left-[100px] xl:bottom-[80px]  z-10">
            <p className="text-[32px] font-bold text-white xl:text-[44px]">
              {currentData?.brandBanner?.banner.title}
            </p>
            <p className="mt-2 text-white whitespace-pre-line text-[12px] xl:text-[16px] leading-[1.5] ">
              {currentData?.brandBanner.banner.desc}
            </p>
          </div>
          <Link
            href={currentData?.brandBanner.banner.url}
            className="mt-5 button-basic bg-themeLGrey z-10 xl:mt-0"
          >
            <p className="txt leading-[18px] !font-semibold">
              브랜드 자세히 보기
            </p>
          </Link>
          <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src={currentData?.brandBanner?.banner?.img}
              alt={"img"}
              width={1920}
              height={380}
              className="w-full h-full object-cover hidden xl:block"
            />
            <Image
              src={currentData?.brandBanner?.banner?.moImg}
              alt={"img"}
              width={360}
              height={400}
              className="w-full h-full object-cover block xl:hidden"
            />
          </div>
        </div>
      )}
    </div>
  );
}

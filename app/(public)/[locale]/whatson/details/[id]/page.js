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
  1: {
    name: "kyobo",
    tag: "원그로브 인사이드",
    title: "교보문고가 6년 만에 새 서점을 엽니다",
    date: "2025. 04. 21",
    image1: {
      img: {
        src: "/images/whatson/detail/kyobo/img_kyobo1.png",
        caption:
          "사람과 책이 만드는 특별한 숲, 교보문고가 원그로브에 옵니다. (이미지 제공: 교보문고)",
        width: "1200",
        height: "753",
      },
    },
    image2: {
      img: {
        src: "/images/whatson/detail/kyobo/img_kyobo2.png",
        caption: "2025년 4월 25일, 오픈 준비 중인 교보문고 원그로브점.",
        width: "1080",
        height: "540",
      },
    },
    image3: [
      {
        src: "/images/whatson/detail/kyobo/img_kyobo21.png",
        caption: "BOOKSCAPE: 책과 사람이 만드는 풍경 (이미지 제공: 교보문고)",
        width: "1080",
        height: "540",
      },
      {
        src: "/images/whatson/detail/kyobo/img_kyobo22.png",
        caption:
          "원그로브, 사람과 책이 만드는 특별한 숲 (이미지 제공: 교보문고)",
        width: "1080",
        height: "540",
      },
    ],
    image4: {
      img: {
        src: "/images/whatson/detail/kyobo/img_bottom.png",
        caption: "2025년 4월 25일, 오픈 준비 중인 교보문고 원그로브점.",
        width: "1080",
        height: "540",
      },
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
        <h3>“사람은 책을 만들고, 책은 사람을 만든다”</h3>
        <br />
        <br />
        <p>
          컬러TV가 처음 등장하고, 세계 최초 우주 왕복선 콜럼비아호가 발사되는 등
          사회 경제적으로 급성장하던 1980년대 초반, 교보문고는 ‘사람은 책을
          만들고 책은 사람을 만든다’는 신용호 창립자의 철학을 바탕으로 광화문에
          단일층 최대 규모로 첫 서점을 열었습니다.
        </p>
        <br />
        <br />
        <p>교보문고의 창립 이념은 크게 3가지입니다.</p>
        <br />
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
    editor02: (
      <>
        <h3>
          창가 너머 정원이 보이는 서점,
          <br />
          교보문고가 원그로브에 새로 문을 엽니다
        </h3>
        <br />
        <p>
          교보문고 오프라인 매장의 목표는 ‘오고 싶고 머무르고 싶은 서점’인데요.
          광화문점이나 강남점을 보면, 점차 점포 내 통로를 넓히고 전면 진열을
          늘리면서 방문객이 보다 쉽게 책을 접할 수 있도록 하는 걸 볼 수
          있습니다.
          <br /> <br />
          그런 교보문고가 6년 만에 새로운 곳에 서점을 엽니다. 바로 원그로브에
          말이죠.
          <br /> <br />
          교보문고 원그로브점은 어떤 모습일까요? 한 가지 힌트를 드리자면,
          정원으로 둘러싸인 지하 1층에 위치해 있다는 사실입니다. 또한 교보문고
          광화문점에 있는 대형 글판을 원그로브점에서도 볼 수 있다고 해요.
          이번에는 70미터의 새로운 글판으로 된 FLOW TEXT를 선보인다고 하네요.
          어린이가 좋아하는 복층 공간으로 구성되어 가족이 함께 편안한 독서를
          즐길 수 있는 올망졸망 키즈존, 책은 물론이고 만화와 음반, 피규어 캐릭터
          등 나만의 취향을 위한 특화 공간 PLAY AGIT도 준비되어 있습니다.
          <br /> <br />
          교보문고 원그로브점은 오는 4월 25일 오픈합니다. <br /> <br /> 창가
          너머 정원이 보이는 서점, 교보문고 원그로브점으로 초대합니다. 이곳에서
          사람과 책이 만드는 새로운 풍경을 만들어갈 당신을 기다립니다.
        </p>
      </>
    ),
    editor03: (
      <>
        <h3 className="text-[#A09673]">
          사람과 책이 만드는
          <br />
          새로운 풍경을 만들어갈 당신을 기다립니다
        </h3>
      </>
    ),
    logoImage: "/images/whatson/detail/kyobo/pattern-1.svg",
    logoImageBottom: "/images/whatson/detail/kyobo/pattern-bottom-1.svg",
    moLogoImage: "/images/whatson/detail/kyobo/mo-pattern-1.svg",
    moLogoImageBottom: "/images/whatson/detail/kyobo/mo-pattern-bottom-1.svg",
    brandBanner: {
      banner: {
        img: "/images/whatson/detail/kyobo/brandBanner.png",
        moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
        title: "Enhancing Your Work and Life in One Grove",
        desc: `일과 삶이 분리되지 않고 자연스럽게 연결되는 원그로브`,
        url: "/lifestyle/1",
        button: "Plan Your visit ",
      },
    },
    list: [
      {
        id: 2,
        flag: "Stories of One Grove",
        src: "/images/whatson/detail/magoc/list-img01.png",
        alt: "what's on inside",
        title: "서울에서 가장 젊고 활력 넘치는 땅, 마곡",
        date: "2025. 04. 21",
        url: "/whatson/details/2",
      },
      {
        id: 3,
        flag: "Stories of One Grove",
        src: "/images/whatson/detail/magoc/list-img03.png",
        alt: "what's on inside",
        title: "당신의 가능성이 자라나는 숲, 원그로브",
        date: "2025. 04. 21",
        url: "/whatson/details/3",
      },
    ],
  },
  2: {
    name: "magoc",
    tag: "원그로브 인사이드",
    title: "서울에서 가장 젊고 활력 넘치는 땅, 마곡",
    date: "2025. 04. 21",
    logoImage: "/images/whatson/detail/magoc/pattern-1.svg",
    logoImageBottom: "/images/whatson/detail/magoc/pattern-bottom-1.svg",
    moLogoImage: "/images/whatson/detail/magoc/mo-pattern-1.svg",
    moLogoImageBottom: "/images/whatson/detail/magoc/mo-pattern-bottom-1.svg",
    image1: {
      img: {
        src: "/images/whatson/detail/magoc/img1.png",
        caption:
          "1999년에 촬영된 마곡 지역 공항로 (출처: 서울연구데이터서비스)",
        width: "1720",
        height: "1080",
      },
    },
    editor: (
      <>
        <p>
          &lt;도시의 승리&gt;를 쓴 하버드대학교 경제학과 교수 에드워드
          글레이저는 “인류 역사상 가장 위대한 발명품은 도시”라고 주장했습니다.
          바퀴, 화약, 금속활자의 발명이 인류 문명에 큰 기여를 한 건 맞지만, 이
          모든 배경에는 도시라는 종합 플랫폼이 있었기 때문이죠. 오늘날 인류의
          절반 이상이 살고 있는 도시는 위대한 발명품인 동시에 살아 숨 쉬는
          생명체와 같아요. 탄생, 성장, 성숙, 소멸, 재생의 단계를 반복하고
          있거든요. 그리고 이를 가장 잘 보여주는 사례가 있어요. 서울 마곡입니다.
          <br />
          <br />
          서울의 서남부, 한강을 따라 넓게 펼쳐진 마곡은 예로부터 곡창지로
          유명했던 곳이에요. 동 이름의 유래에서도 엿볼 수 있어요.
          마곡(麻谷)에서는 삼베옷을 만드는 데 필요한 삼(麻)이 많이 났고, 근처에
          있는 화곡(禾谷)은 벼가 익어가는 골짜기 마을을 뜻했다고 해요. 실제로
          마곡은 2000년대 후반까지 벼농사가 이뤄졌던 서울의 마지막
          농경지였습니다.
        </p>
      </>
    ),
    slide: {
      caption:
        "서울 마곡도시개발구역(2005), 가양동 아파트단지와 마곡 지역(1999) (출처: 서울연구데이터서비스)",
      slideData: [
        {
          src: "/images/whatson/detail/magoc/swiper-Image1.png",
          alt: "서울 마곡도시개발구역(2005), 가양동 아파트단지와 마곡 지역(1999) (출처: 서울연구데이터서비스)",
        },
        {
          src: "/images/whatson/detail/magoc/swiper-Image2.png",
          alt: "서울 마곡도시개발구역(2005), 가양동 아파트단지와 마곡 지역(1999) (출처: 서울연구데이터서비스)",
        },
        {
          src: "/images/whatson/detail/magoc/swiper-Image3.png",
          alt: "서울 마곡도시개발구역(2005), 가양동 아파트단지와 마곡 지역(1999) (출처: 서울연구데이터서비스)",
        },
      ],
    },
    image2: {
      img: {
        src: "/images/whatson/detail/magoc/img2.png",
        caption:
          "1996년에 지어진 마곡역. 무려 12년 동안 무정차 구간으로 있다가 2008년부터 정식으로 영업 시작. (출처: 서울연구데이터서비스)",
        width: "1080",
        height: "540",
      },
    },
    editor02: (
      <>
        <p>
          과거의 마곡이 농경 중심지였다면, 이제는 미래 지향적 첨단산업과 글로벌
          기업이 모이는 ‘마곡 비즈니스 지구(Magok Business District)’로
          탈바꿈하고 있어요. 지난 수십 년간 도시개발이 진행되면서 교통 접근성이
          많이 개선됐고 최신식 프라임 오피스가 생겨나면서 서울 서남권의 새로운
          업무 중심지로 떠오르고 있어요. 이미 LG, 롯데, 코오롱 등 국내외 유수의
          기업들이 연구시설과 본사를 마곡에 자리 잡았고, 바이오와 IT, 융합기술
          등 첨단 산업 분야의 기업들도 마곡에 새로 터를 잡는 추세예요.
        </p>
      </>
    ),
    editor03: (
      <>
        <h4>마곡의 미래를 원그로브와 함께</h4>
        <br />
        <p>
          이쯤 되면 서울에서 가장 젊고 활력 넘치는 땅, 마곡 한가운데에 새롭게
          탄생한 원그로브(One Grove)의 미래가 궁금해집니다. <br />
          <br /> 도시의 가까운 미래는, 그 길을 먼저 가본 다른 도시에서 엿볼 수
          있겠죠. 쇠퇴한 설탕 정제 공장이 있던 지역을 업무권역으로 재생시킨
          홍콩의 쿼리베이, 요코하마의 미나토미라이, 런던의 카나리 워프, 파리
          외곽의 신도시 라데팡스 등은 모두 이미 도심과 조금 떨어져 있지만 주요
          업무 권역으로 성공적으로 자리 잡은 사례들이에요. 이들 도시는 신생 업무
          지구가 형성되며 기존 도심권보다 현대적이고 쾌적한 환경으로 기업과
          직원들에게 큰 호응을 얻고 있어요.
        </p>
      </>
    ),
    image3: {
      img: {
        src: "/images/whatson/detail/magoc/img3.png",
        caption:
          "서울에서 가장 젊고 활력 넘치는 땅, 마곡 한가운데에 새롭게 탄생한 원그로브",
        width: "1720",
        height: "1080",
      },
    },
    editor04: (
      <>
        <p>
          위대한 발명품, 도시도 결국 사람과 시간에 의해 성장하고 성숙되어
          갑니다. 마곡 비즈니스 지구 역시 글로벌 사례처럼 사람들이 자주 찾으면서
          새로운 업무 트렌드를 반영한 미래형 비즈니스 중심지로 자리매김할 것으로
          기대돼요.
        </p>
        <br />
        <br />
        <h3 className="text-[#A09673] text-center">
          마곡의 역사성과 현대적 발전을 연결하고
          <br />
          도심 속에서 자연을 경험할 수 있는
          <br />
          특별한 공간, 원그로브
        </h3>
        <br />
        <br />
        <br />
        <p>
          특히 원그로브는 비옥한 땅이라는 마곡의 역사성과 현대적 발전을 연결하고
          도심 속에서 자연을 경험할 수 있는 특별한 공간으로 중요한 역할을 할
          거예요. 비즈니스와 일상을 연결하는 가능성의 숲으로 당신을 초대합니다.
          도시에서 만나는 유일한 숲, 원그로브에서 당신의 특별한 하루를 보내세요.
        </p>
      </>
    ),
    image4: {
      img: {
        src: "/images/whatson/detail/magoc/img4.png",
        caption: "",
        width: "1080",
        height: "540",
      },
    },
    brandBanner: {
      banner: {
        img: "/images/whatson/detail/magoc/pc_banner.png",
        moImg: "/images/whatson/detail/magoc/mo_banner.png",
        title: "Enhancing Your Work and Life in One Grove",
        desc: `일과 삶이 분리되지 않고 자연스럽게 연결되는 원그로브`,
        url: "/lifestyle/1", // todo 랜딩 페이지 확인
        button: "Plan Your visit ",
      },
    },
    list: [
      {
        id: 1,
        flag: "Stories of One Grove",
        src: "/images/whatson/detail/magoc/list-img02.png",
        alt: "what's on inside",
        title: "교보문고가 6년 만에 새 서점을 엽니다",
        date: "2025. 04. 21",
        url: "/whatson/details/1",
      },
      {
        id: 3,
        flag: "Stories of One Grove",
        src: "/images/whatson/detail/magoc/list-img03.png",
        alt: "what's on inside",
        title: "당신의 가능성이 자라나는 숲, 원그로브",
        date: "2025. 04. 21",
        url: "/whatson/details/3",
      },
    ],
  },
  3: {
    name: "onegrove",
    tag: "원그로브 인사이드",
    title: "당신의 가능성이 자라나는 숲, 원그로브",
    date: "2025. 04. 21",
    logoImage: "/images/whatson/detail/onegrove/pattern-1.svg",
    logoImageBottom: "/images/whatson/detail/onegrove/pattern-bottom-1.svg",
    moLogoImage: "/images/whatson/detail/onegrove/mo-pattern-1.svg",
    moLogoImageBottom:
      "/images/whatson/detail/onegrove/mo-pattern-bottom-1.svg",
    image1: {
      img: {
        src: "/images/whatson/detail/onegrove/img1.png",
        caption:
          "원그로브는 유일함을 의미하는 ‘ONE’과 숲을 뜻하는 ‘GROVE’가 더해져 도심 한가운데 자리 잡은 ‘유일한 숲’을 의미해요.",
        width: "1200",
        height: "753",
      },
    },
    editor: (
      <>
        <h4>도시에서 만나는 유일한 숲</h4>
        <br />
        <br />
        <p>
          서울의 서남부, 마곡에 위치한 원그로브(One Grove)는 국내 최대 규모의
          오피스와 리테일, 풍부한 녹지를 아우르는 복합공간이에요. 연면적 약 9만
          5천 평 규모의 업무시설, 약 4만 5천 평 규모의 판매시설로 구성되며
          서울에서 세 번째로 큰 규모로 마곡의 랜드마크로 꼽히고 있어요.
          <br />
          <br />
          물론 규모가 큰 게 전부는 아니에요. 원그로브는 프라임 오피스뿐 아니라
          입주사 전용 라운지, 회의실, 휴게실 등 비즈니스를 지원하는 프리미엄
          어메니티, 숲과 정원, 쇼핑몰이 결합된 복합 공간으로 기존 업무 공간의
          개념을 새롭게 정의하고 있어요.
        </p>
      </>
    ),

    image2: [
      {
        src: "/images/whatson/detail/onegrove/img2.png",
        caption:
          "수호초, 청단풍, 맥문동, 흰말채나무, 수수꽃다리, 나무수국 등으로 구성된 중앙정원 ",
        width: "1080",
        height: "540",
      },
      {
        src: "/images/whatson/detail/onegrove/img2-2.png",
        caption:
          "지하철 5호선 마곡역과 9호선∙공항철도 마곡나루역을 관통하는 지하공공보행통로",
        width: "1080",
        height: "540",
      },
    ],

    editor02: (
      <>
        <p>
          먼저 녹지 공간이 인상적이에요. 유일함을 의미하는 ‘ONE’과 숲을 뜻하는
          ‘GROVE’가 더해져 도심 한가운데 자리 잡은 원그로브는 ‘유일한 숲’이라는
          브랜드 정체성에 걸맞게 4개의 오피스동 가운데에 선큰형 중앙정원을
          배치했어요. 중앙정원을 통해 도심에서도 제철을 느끼며 일상에 녹아든
          자연을 경험할 수 있답니다.
        </p>
        <br />
        <br />
        <h3 className="text-center text-[#A09673]">
          도심에서 제철을 느끼며 일상에 녹아든
          <br />
          자연을 경험할 수 있는 중앙정원
        </h3>
      </>
    ),
    slide: {
      caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
      slideData: [
        {
          src: "/images/whatson/detail/onegrove/swiper-Image1.png",
          alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        },
        {
          src: "/images/whatson/detail/onegrove/swiper-Image2.png",
          alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        },
        {
          src: "/images/whatson/detail/onegrove/swiper-Image3.png",
          alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        },
      ],
    },
    editor03: (
      <>
        <h4>일도 산책도 쇼핑도 함께</h4>
        <br />
        <br />
        <p>
          저층부 리테일 공간인 원그로브몰은 쇼핑 이상의 가치를 전달해요. 2025년
          상반기에 개장하는 원그로브몰은 복합쇼핑몰로서 쇼핑과 외식, 다양한
          체험을 제공할 예정이에요. 현재 영업 중인 이마트 트레이더스를 비롯해
          교보문고, 유니클로, 무인양품, 팀홀튼 등 트렌디한 패션, 라이프스타일,
          키즈 브랜드가 입점을 준비하고 있고, 파인 다이닝, 병원 등의 서비스
          시설까지 갖춰 마곡 인근 직장인과 주민의 생활 편의성을 크게 개선할
          전망이에요.
        </p>
      </>
    ),
    image3: {
      img: {
        src: "/images/whatson/detail/onegrove/img3.png",
        caption:
          "원그로브 건물은 지하 7층부터 지상 11층까지 총 4개 동으로 이루어져 있어요. 이중 업무 시설은 지상 3층~11층, 원그로브몰은 지하 2층~지상 2층에 위치해 있어요.",
        width: "1200",
        height: "758",
      },
    },
    editor04: (
      <>
        <p>
          최근 업무 공간의 트렌드는 일과 삶이 분리되지 않고 자연스럽게 연결되는
          방향으로 변화하고 있죠. 원그로브의 업무 공간도 이런 흐름을 잘 반영하고
          있어요. 원그로브에서는 업무와 휴식의 경계가 자연스럽게 어우러집니다.
          일에 몰입하다가 휴식이 필요할 때면, 입주사가 이용할 수 있는 프리미엄
          어메니티 공간에서 상쾌하게 재충전할 수 있어요.
        </p>
        <br />
        <br />
        <h3 className="text-[#A09673] text-center">
          일과 쉼이 공존하는 새로운 오피스 라이프스타일,
          <br />
          원그로브에서 만나보세요.
        </h3>
      </>
    ),
    image4: {
      img: {
        src: "/images/whatson/detail/onegrove/img4.png",
        caption: "저층부 리테일 공간 원그로브몰",
        width: "1080",
        height: "540",
      },
    },
    brandBanner: {
      banner: {
        color: "white",
        // 추후 이미지 수정
        img: "/images/whatson/detail/onegrove/pc_banner.png",
        moImg: "/images/whatson/detail/onegrove/mo_banner.png",
        title: "Enhancing Your Work and Life in One Grove",
        desc: `일과 삶이 분리되지 않고 자연스럽게 연결되는 원그로브`,
        url: "/lifestyle/1", // todo 랜딩 페이지 확인
        button: "Plan Your visit ",
      },
    },
    list: [
      {
        id: 1,
        flag: "Stories of One Grove",
        src: "/images/whatson/detail/magoc/list-img02.png",
        alt: "what's on inside",
        title: "교보문고가 6년 만에 새 서점을 엽니다",
        date: "2025. 04. 21",
        url: "/whatson/details/1",
      },
      {
        id: 2,
        flag: "Stories of One Grove",
        src: "/images/whatson/detail/magoc/list-img01.png",
        alt: "what's on inside",
        title: "서울에서 가장 젊고 활력 넘치는 땅, 마곡",
        date: "2025. 04. 21",
        url: "/whatson/details/2",
      },
    ],
  },
};

const listData = {
  title: "Where everyday moments become stories",
  list: [
    {
      id: 1,
      flag: "Stories of One Grove",
      src: "/images/whatson/detail/magoc/list-img02.png",
      alt: "what's on inside",
      title: "교보문고가 6년 만에 새 서점을 엽니다",
      date: "2025. 04. 21",
      url: "/whatson/details/1",
    },
    {
      id: 2,
      flag: "Stories of One Grove",
      src: "/images/whatson/detail/magoc/list-img01.png",
      alt: "what's on inside",
      title: "서울에서 가장 젊고 활력 넘치는 땅, 마곡",
      date: "2025. 04. 21",
      url: "/whatson/details/2",
    },

    {
      id: 3,
      flag: "Stories of One Grove",
      src: "/images/whatson/detail/magoc/list-img03.png",
      alt: "what's on inside",
      title: "당신의 가능성이 자라나는 숲, 원그로브",
      date: "2025. 04. 21",
      url: "/whatson/details/3",
    },
  ],
};

const nameMap = { 1: "kyobo", 2: "magoc", 3: "onegrove" };

export default function TestDetail() {
  SwiperCore.use([Navigation, Scrollbar, Autoplay]);
  const { id } = useParams();
  const [currentData, setCurrentData] = useState(null);

  const [name, setName] = useState(nameMap[id], "kyobo");
  const [isMobile, setIsMobile] = useState(false);

  const imgtop = isMobile
    ? `/images/whatson/detail/${currentData?.name}/mo-pattern-1.svg`
    : `/images/whatson/detail/${currentData?.name}/pattern-1.svg`;
  const imgBottom = isMobile
    ? `url(/images/whatson/detail/${currentData?.name}/mo-pattern-bottom-1.svg)`
    : `url(/images/whatson/detail/${currentData?.name}/pattern-bottom-1.svg)`;

  useEffect(() => {
    if (id && data[id]) {
      setCurrentData(data[id]);
      setName(nameMap[id] || "kyobo");
    } else {
      setCurrentData(null);
    }
  }, [id]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1280px)");

    setIsMobile(mediaQuery.matches);

    const handleResize = () => {
      setIsMobile(mediaQuery.matches);
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  if (!currentData) {
    return <></>;
  }
  return (
    <div className="  overflow-hidden mt-[50px] xl:mt-[220px] ">
      <div className="whatson-inside-detail whatson-detail detail-wrap xl:pb-[80px] box-border">
        <div className="h-full relative xl:w-full xl:max-w-[940px] xl:mx-auto">
          <div className=" w-full box-border">
            <h3 className="text-themeGrey text-body5 font-medium xl:text-body3">
              {currentData?.tag}
            </h3>
            <h1 className="mt-[4px] text-[32px] font-bold text-black break-words break-keep xl:text-h3">
              {currentData?.title}
            </h1>
            <p className="mt-1 text-[12px] text-themeGray66 font-normal xl:mt-[4px] xl:text-body5 opacity-80">
              {currentData?.date}
            </p>
          </div>
        </div>
        {/*로고 100% 이미지 상단*/}
        <div
          className={`mt-[40px] w-[calc(100% + 40px)] -mx-5 box-border bg-center bg-no-repeat bg-size-[100%_auto] xl:mt-[60px] xl:w-full xl:bg-size-[100%_123px] xl:mx-auto `}
          style={{
            backgroundImage: imgtop,
            backgroundSize: isMobile ? "100% 61px" : "100% 86px",
          }}
        >
          <div className="block mx-auto w-full h-[61px] xl:w-auto xl:h-[86px] overflow-hidden ">
            <Image
              src={isMobile ? currentData?.moLogoImage : currentData?.logoImage}
              alt={"img"}
              width={isMobile ? 360 : 1920}
              height={isMobile ? 61 : 86}
              className="block mx-auto max-w-full w-full h-[61px] xl:w-full xl:h-[86px] xl:object-cover"
            />
          </div>
        </div>

        {/* 이미지 1개인 경우 캡션 공통*/}
        <div className="w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-5 xl:px-10 box-border xl:mt-[90px]">
          <Image
            src={currentData?.image1?.img?.src}
            alt={"img"}
            width={currentData?.image1?.img?.width}
            height={currentData?.image1?.img?.height}
            className="w-fill h-auto block"
          />
          <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-5 leading-[150%]">
            {currentData?.image1?.img?.caption}
          </p>
        </div>
        {/* 텍스트 영역 */}
        <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
          <div className="w-fit mx-auto xl:max-w-[900px]">
            <Editor data={currentData?.editor} />
          </div>
        </div>
        {id === "1" && (
          <>
            <div className="w-fit max-w-[1280px] mt-[60px] box-border xl:px-10 xl:mt-[80px] xl:mx-auto">
              <Image
                src={currentData?.image2?.img?.src}
                alt={"img"}
                width={currentData?.image2?.img?.width}
                height={currentData?.image2?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image2?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image2?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="flex flex-row gap-[12px] w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-10 box-border xl:mt-[80px]">
              {currentData?.image3.map((image, index) => (
                <div key={index}>
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px] text-center">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] box-border xl:px-10 xl:mt-[80px] xl:mx-auto">
              <Image
                src={currentData?.image4?.img?.src}
                alt={"img"}
                width={currentData?.image4?.img?.width}
                height={currentData?.image4?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image4?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image4?.img?.caption}
                </p>
              )}
            </div>
          </>
        )}
        {id === "2" && ( // magoc인 경우 이쪽에 위치함
          <>
            <div className="w-full mt-[60px] xl:max-w-[1280px] xl:mt-[80px] xl:mx-auto">
              {/* 슬라이드 영역 */}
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
                {currentData?.slide?.slideData.map((sl, index) => (
                  <SwiperSlide key={index} className="!w-[280px] xl:!w-[836px]">
                    <div className="overflow-hidden">
                      <Image
                        src={sl?.src}
                        width={836}
                        height={418}
                        className="w-[280px] xl:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                        alt={sl?.alt || "img"}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                {currentData?.slide?.caption}
              </p>
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] px-5 box-border xl:px-10 xl:mt-[80px] xl:mx-auto">
              <Image
                src={currentData?.image2?.img?.src}
                alt={"img"}
                width={currentData?.image2?.img?.width}
                height={currentData?.image2?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image2?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image2?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-10 box-border xl:mt-[80px]">
              <Image
                src={currentData?.image3?.img?.src}
                alt={"img"}
                width={currentData?.image3?.img?.width}
                height={currentData?.image3?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image3?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image3?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border  xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-10 box-border xl:mt-[80px]">
              <Image
                src={currentData?.image4?.img?.src}
                alt={"img"}
                width={currentData?.image4?.img?.width}
                height={currentData?.image4?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image4?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image4?.img?.caption}
                </p>
              )}
            </div>
          </>
        )}
        {id === "3" && (
          ///* 이미지 2개인 경우 캡션 */
          <>
            <div className="flex flex-row gap-[12px] w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-10 box-border xl:mt-[80px]">
              {currentData?.image2.map((image, index) => (
                <div key={index}>
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="w-full mt-[60px] xl:max-w-[1280px] xl:mt-[80px] xl:mx-auto">
              {/* 슬라이드 영역 */}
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
                {currentData?.slide?.slideData.map((sl, index) => (
                  <SwiperSlide key={index} className="!w-[280px] xl:!w-[836px]">
                    <div className="overflow-hidden">
                      <Image
                        src={sl?.src}
                        width={836}
                        height={418}
                        className="w-[280px] xl:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                        alt={sl?.alt || "img"}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                {currentData?.slide?.caption}
              </p>
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-full mt-[60px]  max-w-[1280px] mx-auto xl:px-10 box-border xl:mt-[80px] xl:w-fit">
              <Image
                src={currentData?.image3?.img?.src}
                alt={"img"}
                width={currentData?.image3?.img?.width}
                height={currentData?.image3?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image3?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image3?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
            <div className="w-full  mt-[60px] max-w-[1280px] mx-auto xl:px-10 box-border xl:mt-[80px] xl:w-fit">
              <Image
                src={currentData?.image4?.img?.src}
                alt={"img"}
                width={currentData?.image4?.img?.width}
                height={currentData?.image4?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image4?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image4?.img?.caption}
                </p>
              )}
            </div>
          </>
        )}

        <div
          className={`mt-[60px] w-[calc(100% + 40px)] -mx-5 xl:mt-[80px] box-border bg-center bg-no-repeat bg-size-[100%_auto] xl:bg-size-[100%_123px] xl:mx-auto`}
          style={{
            backgroundImage: imgBottom,
            backgroundSize: "100% 1234px",
          }}
        >
          <div className="block w-full h-auto xl:w-auto xl:h-[86px] xl:mx-auto overflow-hidden bg-white">
            <Image
              src={
                isMobile
                  ? currentData?.moLogoImageBottom
                  : currentData?.logoImageBottom
              }
              alt={"img"}
              width={isMobile ? 360 : 1920}
              height={isMobile ? 61 : 123}
              className="block mx-auto max-w-full w-full h-[61px] xl:w-full xl:h-[86px] xl:object-cover"
            />
          </div>
        </div>

        {/* 이미지 2개인 경우 캡션 */}
        {/*<div className="flex flex-row gap-[12px] w-fit max-w-[1280px] px-10 box-border">*/}
        {/*  <div>*/}
        {/*    <Image*/}
        {/*      src={currentData?.image2?.img?.src}*/}
        {/*      alt={"img"}*/}
        {/*      width={currentData?.image2?.img?.width}*/}
        {/*      height={currentData?.image2?.img?.width}*/}
        {/*      className="w-fill h-auto block"*/}
        {/*    />*/}
        {/*    <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">*/}
        {/*      {currentData?.image2?.img?.caption}*/}
        {/*    </p>*/}
        {/*  </div>*/}
        {/*  <div>*/}
        {/*    <Image*/}
        {/*      src={currentData?.image2?.src2}*/}
        {/*      alt={"img"}*/}
        {/*      width={1720}*/}
        {/*      height={1080}*/}
        {/*      className="w-fill h-auto block"*/}
        {/*    />*/}
        {/*    <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">*/}
        {/*      {currentData?.image2?.caption2}*/}
        {/*    </p>*/}
        {/*  </div>*/}
        {/*</div>*/}
        {/*로고 이미지 하단*/}
      </div>

      <div className="mt-[100px] xl:mt-[120px] mx-auto xl:max-w-[1280px] xl:px-10 box-border">
        <BottomList data={currentData?.list} title={listData?.title} />
      </div>
      {currentData?.brandBanner?.banner && (
        <div className="relative flex items-center justify-center mt-[100px] flex-col w-full h-auto px-5 py-[40px] box-border xl:h-[300px] xl:mt-[140px] xl:gap-[40px] overflow-hidden">
          <div className="flex flex-col xl:left-[100px] xl:bottom-[80px] z-10">
            <p
              className={`font-chap text-body5 font-normal text-center xl:text-[28px] ${currentData?.brandBanner?.banner?.color === "white" ? "text-themeBlack" : "text-white"}`}
            >
              {currentData?.brandBanner?.banner.title}
            </p>
            <p
              className={`whitespace-pre-line  text-[0.75rem] xl:mt-[4px] xl:text-[18px] xl:font-medium xl:line-clamp-[1.65] font-normal  text-center ${currentData?.brandBanner?.banner?.color === "white" ? "text-themeBlack" : "text-white"}`}
            >
              {currentData?.brandBanner.banner.desc}
            </p>
          </div>
          <Link
            href={currentData?.brandBanner.banner.url}
            className={`mt-4 button-basic  z-10 xl:mt-0 ${currentData?.brandBanner?.banner?.color === "white" ? "bg-themeBlack " : "bg-themeLGrey"}`}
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
              height={300}
              className="w-full h-full object-cover hidden xl:block"
            />{" "}
            <Image
              src={currentData?.brandBanner?.banner?.moImg}
              alt={"img"}
              width={360}
              height={172}
              className="w-full h-full object-cover block xl:hidden"
            />
          </div>
        </div>
      )}
    </div>
  );
}

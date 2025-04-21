"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import Editor from "@/app/components/lifestyle/detail/editor/editor";
import GridList from "@/app/components/lifestyle/detail/GridList/gridList";
import BrandInfo from "@/app/components/lifestyle/detail/BrandInfo/brandInfo";

import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";

const data = {
  1: {
    title: "디라이프스타일키친",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/01/pc-img.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/01/mo-img.png", alt: "mo" },
    },
    subTitle: `<p class="font-bold">젊음·건강·아름다움 디-라이프스타일 키친</p>`,
    editor: `<p style="font-size:18px;">설탕 0%의 저탄고지 식단, 지중해 식단, 파이토케미컬 식단의 디-라이프스타일 키친. <br>
디-라이프스타일 키친에서 남프랑스의 달콤한 삶과 쉼을 경험하세요. <br>
<생활의 달인> 3회 방영, 드라마 촬영 맛집, 네이버 예약 맛집.</p>`,
    gridList: {
      smImg: [
        { src: "/images/lifestyle/detail/01/thumb-img1.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/01/thumb-img2.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/01/thumb-img3.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/01/thumb-img4.png", alt: "imgSm" },
      ],
      lgImg: {
        src: "/images/lifestyle/detail/01/thumb-img5.png",
        alt: "imgLg",
      },
      timeTable: [
        { day: "mon", start: "10:30", end: "22:00" },
        { day: "tue", start: "10:30", end: "22:00" },
        { day: "wed", start: "10:30", end: "22:00" },
        { day: "thu", start: "10:30", end: "22:00" },
        { day: "fri", start: "10:30", end: "22:00" },
        { day: "sat", start: "10:30", end: "22:00" },
        { day: "sun", start: "10:30", end: "22:00" },
      ],
    },

    brandInfo: {
      call: "02-6106-0070",
      address: "원그로브몰 B1F",
      web: "https://dlifestyle.co.kr/",
      sns: [
        {
          name: "instagram",
          link: "https://www.instagram.com/dlifestyle_kitchen/",
        },
        { name: "facebook", link: "https://www.facebook.com/dkitchenseoul/" },
      ],
    },
  },
  2: {
    title: "버거킹",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/02/pc-img.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/02/mo-img.png", alt: "mo" },
    },
    subTitle: `<p class="font-bold">고기를 직접 불에 구워, 가장 맛있는 햄버거</p>`,
    editor: `<p style="font-size:18px;">프리미엄 QSR(Quick Service Restaurant) 브랜드로 자리매김한 버거킹을 원그로브에서 만나보세요.<br>
1984년 종로점을 오픈하며 한국에 진출한 이래, 현재 전국에서 515개 매장을 운영 중인 버거킹은 좋은 품질의 제품(Quality), 친절한 서비스(Service), 청결한 매장(Cleanliness)을 약속합니다.<br>
더욱 풍성하고 맛있는 제품과 정성을 다하는 고객 서비스로 여러분께 더욱 가까이 다가가도록 하겠습니다.</p>`,
    gridList: {
      smImg: [
        { src: "/images/lifestyle/detail/02/thumb-img1.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/02/thumb-img2.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/02/thumb-img3.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/02/thumb-img4.png", alt: "imgSm" },
      ],
      lgImg: {
        src: "/images/lifestyle/detail/02/thumb-img5.png",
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
        {
          name: "instagram",
          link: "https://www.instagram.com/burgerkingkorea",
        },
        {
          name: "facebook",
          link: "https://www.facebook.com/burgerkingkorea",
        },
        {
          name: "x",
          link: "https://x.com/BurgerKing_KOR",
        },
        {
          name: "youtube",
          link: "https://www.youtube.com/@burgerking_korea",
        },
      ],
    },
  },
  3: {
    title: "빕스",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/03/pc-img.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/03/mo-img.png", alt: "mo" },
    },
    subTitle: `<p class="font-bold">프리미엄 스테이크 & 시즈널 샐러드 바</p>`,
    editor: `<p style="font-size:18px;">한국의 No.1 패밀리 레스토랑, 빕스.<br/>
빕스는 고급 스테이크 하우스에서만 맛볼 수 있던 프리미엄 스테이크와 계절마다 변하는 다채롭고 신선한 샐러드 바로
고객에게 특별한 외식 경험을 선사하고 있습니다.<br/>
고급스럽고 세련된 프리미엄 다이닝 공간에서 특별한 경험을 즐겨보세요.</p>`,
    gridList: {
      smImg: [
        { src: "/images/lifestyle/detail/03/thumb-img1.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/03/thumb-img2.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/03/thumb-img3.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/03/thumb-img4.png", alt: "imgSm" },
      ],
      lgImg: {
        src: "/images/lifestyle/detail/03/thumb-img5.png",
        alt: "imgLg",
      },
      timeTable: [
        { day: "mon", start: "10:30", end: "22:00" },
        { day: "tue", start: "10:30", end: "22:00" },
        { day: "wed", start: "10:30", end: "22:00" },
        { day: "thu", start: "10:30", end: "22:00" },
        { day: "fri", start: "10:30", end: "22:00" },
        { day: "sat", start: "10:00", end: "22:00" },
        { day: "sun", start: "10:00", end: "22:00" },
      ],
    },

    brandInfo: {
      call: "02-3661-1997",
      address: "원그로브 2F",
      web: "https://www.ivips.co.kr/intro/250320/intro.asp",
      sns: [
        { name: "instagram", link: "https://www.instagram.com/vips_kr/" },
        {
          name: "facebook",
          link: "https://www.facebook.com/ivips/?locale=ko_KR",
        },
        {
          name: "x",
          link: "https://x.com/vipsvips",
        },
      ],
    },
  },
  4: {
    title: "올리브영",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/04/pc-img.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/04/mo-img.png", alt: "mo" },
    },
    subTitle: `<p class="font-bold">건강한 아름다움을 큐레이팅하는 브랜드</p>`,
    editor: `<p style="font-size:18px;">올리브영은 대한민국 No.1 뷰티 & 헬스 스토어로 전국 1,370여 개 매장과 온라인 서비스를 통해<br/>
일상 속 새로움과 건강한 아름다움을 제안합니다.<br/>
단순한 상품 판매 공간을 넘어 풍부하고 다채로운 고객 경험을 위해 맞춤형 큐레이션, 퀵 커머스, 트렌디한 콘텐츠를 통해<br/>
올리브영만의 즐거운 쇼핑 경험을 제공하고 있어요. 한국을 넘어 글로벌에서도 건강한 아름다움을 만나보세요.</p>`,
    gridList: {
      smImg: [
        { src: "/images/lifestyle/detail/04/thumb-img1.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/04/thumb-img2.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/04/thumb-img3.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/04/thumb-img4.png", alt: "imgSm" },
      ],
      lgImg: {
        src: "/images/lifestyle/detail/04/thumb-img5.png",
        alt: "imgLg",
      },
      timeTable: [
        { day: "mon", start: "10:30", end: "22:00" },
        { day: "tue", start: "10:30", end: "22:00" },
        { day: "wed", start: "10:30", end: "22:00" },
        { day: "thu", start: "10:30", end: "22:00" },
        { day: "fri", start: "10:30", end: "22:00" },
        { day: "sat", start: "10:30", end: "22:00" },
        { day: "sun", start: "10:30", end: "22:00" },
      ],
    },

    brandInfo: {
      call: "02-3661-1997",
      address: "원그로브 B1F",
      web: "https://www.oliveyoung.co.kr/",
      sns: [
        {
          name: "instagram",
          link: "https://www.instagram.com/oliveyoung_official/",
        },
        {
          name: "facebook",
          link: "https://www.facebook.com/OLIVEYOUNG",
        },
        {
          name: "youtube",
          link: "https://www.youtube.com/user/cjoliveyoung",
        },
      ],
    },
  },
  5: {
    title: "챔피언더블랙벨트",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/05/pc-img.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/05/mo-img.png", alt: "mo" },
    },
    subTitle: `<p class="font-bold">와일드한 에너지가 가득한 어린이 놀이터</p>`,
    editor: `<p style="font-size:18px;">어린이 전용 실내 놀이터 챔피언더블랙벨트는 글로벌 No.1 놀이 체험 그룹, 플레이타임중앙의 대표 브랜드입니다.<br/>
챔피언더블랙벨트는 유아부터 초등학생까지 고루 즐길 수 있는 복합 체험 공간으로, 팔근육이 발달하고 기구 사용을 통한 재미를 탐색하는 학령기 어린이를 분석하여 근력을 키우는 수평, 수직 방향의 놀이 활동을 유도하는 다채로운 시설로 구성되어 있어요.<br/>
400여 평의 공간에서 펼쳐지는 다이내믹한 놀이의 세계로 어린이 여러분을 초대합니다!</p>`,
    gridList: {
      smImg: [
        { src: "/images/lifestyle/detail/05/thumb-img1.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/05/thumb-img2.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/05/thumb-img3.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/05/thumb-img4.png", alt: "imgSm" },
      ],
      lgImg: {
        src: "/images/lifestyle/detail/05/thumb-img5.png",
        alt: "imgLg",
      },
      timeTable: [
        { day: "mon", start: "10:30", end: "22:00" },
        { day: "tue", start: "10:30", end: "22:00" },
        { day: "wed", start: "10:30", end: "22:00" },
        { day: "thu", start: "10:30", end: "22:00" },
        { day: "fri", start: "10:30", end: "22:00" },
        { day: "sat", start: "10:30", end: "22:00" },
        { day: "sun", start: "10:30", end: "22:00" },
      ],
    },

    brandInfo: {
      call: "02-2226-0970",
      address: "원그로브 B1F",
      web: " https://www.worldplaytime.com/KO/index.php",
      sns: [
        {
          name: "instagram",
          link: "https://www.instagram.com/playtime_j_official/",
        },
        {
          name: "youtube",
          link: "https://www.youtube.com/channel/UCgG5m3mTQBwUje8dKTJdLLg",
        },
      ],
    },
  },
  6: {
    title: "팀홀튼",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/06/pc-img.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/06/mo-img.png", alt: "mo" },
    },

    subTitle: `<p class="font-bold">캐나디안 커피 하우스</p>`,
    editor: `<p style="font-size:18px;">60여 년의 시간 동안 캐나다인과 함께한 캐나다의 커피와 문화를 대표하는 팀홀튼이<br/> 당신을 따뜻하게 환영합니다. 팀홀튼은 1964년 캐나다에서 시작해 약 60년 동안<br/> 커피에 대한 전문성을 쌓아온 캐나다 No.1 커피 전문점이에요. 시그니처 음료 메뉴인<br/> ‘더블더블’, ‘아이스캡’, 베이커리 메뉴인 ‘멜트 샌드위치’, ‘허니 크룰러’ 등 다양한 메뉴를<br/> 제공하며 현재 미국, 영국, 두바이 등 전 세계 19개국에서 약 6,000개 매장을 운영하고 있습니다.</p>`,
    gridList: {
      smImg: [
        { src: "/images/lifestyle/detail/06/thumb-img1.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/06/thumb-img2.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/06/thumb-img3.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/06/thumb-img4.png", alt: "imgSm" },
      ],
      lgImg: {
        src: "/images/lifestyle/detail/06/thumb-img5.png",
        alt: "imgLg",
      },
      timeTable: [
        { day: "mon", start: "10:30", end: "22:00" },
        { day: "tue", start: "10:30", end: "22:00" },
        { day: "wed", start: "10:30", end: "22:00" },
        { day: "thu", start: "10:30", end: "22:00" },
        { day: "fri", start: "10:30", end: "22:00" },
        { day: "sat", start: "10:30", end: "22:00" },
        { day: "sun", start: "10:30", end: "22:00" },
      ],
    },

    brandInfo: {
      call: "1599-0505",
      address: "원그로브 1F",
      web: "https://www.tim-hortons.co.kr/WEB0100",
      sns: [
        {
          name: "instagram",
          link: "https://www.instagram.com/timhortons.kr/",
        },
        {
          name: "youtube",
          link: "https://www.youtube.com/@TimHortonsKorea",
        },
      ],
    },
  },
  7: {
    title: "한와담",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/07/pc-img.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/07/mo-img.png", alt: "mo" },
    },

    subTitle: `<p class="font-bold">한식의 맛과 멋을 담은 프리미엄 한우 다이닝</p>`,
    editor: `<p style="font-size:18px;">한와담은 ‘한우, 와인, 담소’라는 세 가지 가치를 정갈하게 풀어낸 프리미엄 한우 다이닝입니다.<br />단순히 고기를 굽는 공간이 아닌, 깊은 맛과 진심 어린 소통이 오가는 온전한 미식의 장을 지향하며 엄선된 한우와 곁들일 수 있는 와인 페어링, 절제된 인테리어와 섬세한 서비스로 품격 있는 경험을 완성합니다.<br/>
    한와담이 진정으로 추구하는 건 ‘사람’입니다. 가장 맛있는 순간은 언제나 좋은 대화에서 시작된다는 믿음 아래, 모든 접객과 공간의 중심엔 담소의 시간이 있습니다.<br />비즈니스 미팅부터 가족 모임, 특별한 날의 만찬까지. 한와담은 시간을 기억하게 만드는 다이닝으로 고객의 일상에 깊이 스며듭니다.</p>`,
    gridList: {
      smImg: [
        { src: "/images/lifestyle/detail/07/thumb-img1.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/07/thumb-img2.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/07/thumb-img3.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/07/thumb-img4.png", alt: "imgSm" },
      ],
      lgImg: {
        src: "/images/lifestyle/detail/07/thumb-img5.png",
        alt: "imgLg",
      },
      timeTable: [
        { day: "mon", start: "11:00", end: "22:00" },
        { day: "tue", start: "11:00", end: "22:00" },
        { day: "wed", start: "11:00", end: "22:00" },
        { day: "thu", start: "11:00", end: "22:00" },
        { day: "fri", start: "11:00", end: "22:00" },
        { day: "sat", start: "11:00", end: "22:00" },
        { day: "sun", start: "11:00", end: "22:00" },
        { breakTime: "15:00 ~ 17:00" },
      ],
    },

    brandInfo: {
      call: "02-3409-2987",
      address: "원그로브 2F",
      web: "",
      sns: [],
    },
  },
  8: {
    title: "교보문고",
    kvImg: {
      pc: { src: "/images/lifestyle/detail/08/pc-img.png", alt: "pc" },
      mo: { src: "/images/lifestyle/detail/08/mo-img.png", alt: "mo" },
    },

    subTitle: `<p class="font-bold">사람은 책을 만들고, 책은 사람을 만든다.</p>`,
    editor: `<p style="font-size:18px;">교보문고는 한국 최대의 서점 브랜드로 1981년 ‘사람은 책을 만들고 책은 사람을 만든다’는 故 신용호 창립자의 철학을 바탕으로 광화문에 첫 문을 열었습니다.<br /> ‘국민교육 진흥의 실천적 구현’, ‘독서인구 저변 확대를 통한 국민정신문화 향상’, ‘사회교육적 기능을 살린 문화공간 창출’이라는 창립 이념을 토대로 단일층 최대 규모의 광화문점을 개점한 이래, 대한민국의 지식과 문화의 상징으로 자리 잡아왔습니다.<br> 6년 만에 새로 문을 여는 교보문고 원그로브점으로 초대합니다.
</p>`,
    gridList: {
      smImg: [
        { src: "/images/lifestyle/detail/08/thumb-img1.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/08/thumb-img2.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/08/thumb-img3.png", alt: "imgSm" },
        { src: "/images/lifestyle/detail/08/thumb-img4.png", alt: "imgSm" },
      ],
      lgImg: {
        src: "/images/lifestyle/detail/08/thumb-img5.png",
        alt: "imgLg",
      },
      timeTable: [
        { day: "mon", start: "10:30", end: "22:00" },
        { day: "tue", start: "10:30", end: "22:00" },
        { day: "wed", start: "10:30", end: "22:00" },
        { day: "thu", start: "10:30", end: "22:00" },
        { day: "fri", start: "10:30", end: "22:00" },
        { day: "sat", start: "10:30", end: "22:00" },
        { day: "sun", start: "10:30", end: "22:00" },
      ],
    },

    brandInfo: {
      call: "1544-1900",
      address: "원그로브 B1F",
      web: "https://store.kyobobook.co.kr/store-info/003",
      sns: [
        {
          name: "instagram",
          link: "https://www.instagram.com/kyobobook_official/",
        },
        {
          name: "facebook",
          link: "https://www.facebook.com/kyobobookonline?orderClick=rwk",
        },
        {
          name: "youtube",
          link: "https://www.youtube.com/c/kbooknews",
        },
      ],
    },
  },

  banner: {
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
  lineBanner: {
    src: "/images/main/linebanner.png",
    alt: "lifestyle",
    title: "Enhancing Your Work and Life in One Grove",
    desc: "지금, 원그로브에 일상의 가치를 새롭게 만나보세요!",
    url: "/about",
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

  if (!currentData) {
    return <div></div>;
  }

  return (
    <div>
      <div className="detail-wrap">
        <div className="w-full mx-auto px-5 xl:max-w-[1280px] box-border ">
          <h1 className="text-[32px] font-bold text-center xl:text-[44px]">
            {currentData?.title}
          </h1>
          <div className="mt-[6px] xl:mt-[12px] font-bold text-[14px] xl:text-[18px] text-center" dangerouslySetInnerHTML={{ __html: currentData?.subTitle }}></div>
        </div>

        <div className="relative w-full h-full min-h-[160px] mt-[60px] overflow-hidden xl:max-h-[600px] xl:mt-[100px] ">
          <Image
            src={currentData?.kvImg.pc.src}
            alt={currentData?.kvImg.pc.alt}
            width={1920}
            height={600}
            className="w-full h-full object-cover xl:block hidden"
          />
          <Image
            src={currentData?.kvImg.mo.src}
            alt={currentData?.kvImg.mo.alt}
            width={720}
            height={320}
            className="w-full h-full object-cover xl:hidden block"
          />
        </div>
        <div className="mx-[20px] mt-[40px] xl:mt-[120px] xl:max-w-[900px] xl:mx-auto">
          <Editor data={currentData?.editor} />
        </div>
        <GridList data={currentData?.gridList} />
        <BrandInfo data={currentData?.brandInfo} />
      </div>
      <div className="mt-[60px] xl:mt-[120px]">
        <BottomList data={data.banner} title={data.listTitle} />
      </div>
      <div className="mt-[60px] xl:mt-[120px]">
        <LineBanner data={data.lineBanner} />
      </div>
    </div>
  );
}

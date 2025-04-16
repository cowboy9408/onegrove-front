import { getTranslations } from "next-intl/server";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import FullImage from "@/app/components/work/FullImage/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import Tab from "@/app/components/common/Tab/Tab";

export default async function aboutPage({ params }) {
  const t = await getTranslations();
  const { locale } = params;
  const aboutData = {
    img: {
      src: "/images/about/bg_gettinghere.png",
      alt: "Getting Here",
      title: "Getting Here",
      subtitle: "원그로브로 오시는 길을 안내해드립니다.",
      MoSubtitle: "원그로브로 오시는 길을 안내해드립니다.",
    },
    list: {
      src: "/images/main/img_main_whatson.png",
      alt: t("mainPage.keyvisual.title"),
      title: t("mainPage.whatson.title"),
      subtitle: <>{t("mainPage.whatson.subtitle")}</>,
      slideData: [
        {
          id: 1,
          tag: "Event & Promotion",
          title: "In One Grove",
          text: <>일과 쉼이 공존하는 새로운 오피스 라이프스타일</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 2,
          tag: "Press & Media",
          title: "In One Grove",
          text: <>일과 쉼이 공존하는 새로운 오피스 라이프스타일</>,
          img: "/images/work/img_listimg1.png",
        },
      ],
    },
    leasing: {
      img: {
        src: "/images/work/img_leasing_bg.png",
        alt: "Leasing",
        title: "Leasing",
        subtitle: "프라임 오피스의 새 지평을 열다",
        MoSubtitle: "프라임 오피스의 새 지평을 열다",
        description:
          "새로운 차원의 업무 경험을 제공하는 프라임 오피스/유니크 비즈니스 클러스터\n 특별한 라이프 스타일을 경험할 수 있는 새로운 공간, 원그로브에 대해 더 자세히 알아보세요.",
        button: "Download Brochure",
        url: "/",
      },
    },
    outdoor: {
      img: {
        src: "/images/work/img_outdoor_bg.png",
        alt: "OUTDOOR SPACE",
        title: "OUTDOOR SPACE",
        subtitle: "도심 속에서 누리는 편안한 휴식 공간",
        MoSubtitle: "도심 속에서 누리는 편안한 휴식 공간",
        description:
          "약 2,300평 규모의 중앙정원은 이용객에게 휴식공간이 되어주는 동시에 쾌적한 업무환경을 조성하며,\n작은 숲을 모티브로 한 약 700평 규모의 선큰가든은 도심 속 자연을 선사합니다.",
        button: "Read more",
        url: "/",
      },
    },
    banner: {
      title: "Walk, shop, eat and drink in One Grove",
      list: [
        {
          id: 1,
          flag: "Event & Promotion",
          src: "/images/banner/img_bottomList1.png",
          alt: "lifestyle",
          title: "버거킹, 오픈 기념 쿠폰을 드려요",
          desc: "불맛, 드디어 원그로브에 상륙. 버거는 굽는 겁니다.",
          url: "/lifestyle/2",
        },

        {
          id: 2,
          flag: "Event & Promotion",
          src: "/images/banner/img_bottomList2.png",
          alt: "lifestyle",
          title: "팀홀튼, 신한카드 혜택으로 조금 더 가까이",
          desc: "신한카드 제휴, 도넛 할인 쿠폰을 드려요.",
          url: "/lifestyle/6",
        },
      ],
    },
    lineBanner: {
      src: "/images/lifestyle/linebanner.png",
      alt: "lifestyle",
      title: "Enhancing Your Work and Life in One Grove",
      desc: "지금, 원그로브에 일상의 가치를 새롭게 만나보세요!",
      url: "/",
    },
  };

  const tabData = [
    {
      id: 0,
      value: "subway",
      title: "지하철",
      map: "/images/about/img_map_subway.png",
      contents: [
        {
          badge: "5호선",
          badgeColor: "#8B50A4",
          title:
            "마곡역 1번, 2번 출구를 통해 원그로브와 직접 연결 5호선 이용 시",
          subtitle: "김포국제공항에서 약 5분, 광화문역에서 약 35분 소요",
        },
        {
          badge: "9호선",
          badgeColor: "#AA9872",
          title: "마곡나루역에서 원그로브까지 도보 6분",
          subtitle:
            "9호선 이용 시 여의도역에서 약 20분, 도심공항터미널(삼성역)에서 약 35분 소요",
        },
        {
          badge: "공항철도",
          badgeColor: "#63BEDF",
          title: "마곡나루역에서 원그로브까지 도보 6분",
          subtitle:
            "공항철도 이용 시 인천국제공항에서 약 35분, 서울역에서 약 26분 소요",
        },
      ],
    },
    {
      id: 1,
      value: "bus",
      title: "버스",
      map: "/images/about/img_map_bus.png",
      contents: [
        {
          badge: "/images/about/icon_bus.svg",
          badgeColor: "#5B5F46",
          title: "반경 500m 이내 간선, 지선 버스 정류장 10개 소재",
          subtitle: "약 20여 대의 버스 이용 가능",
        },
      ],
    },
    {
      id: 2,
      value: "bicycle",
      title: "자전거",
      map: "/images/about/img_map_bicycle.png",
      contents: [
        {
          badge: "5호선",
          badgeColor: "#8B50A4",
          title:
            "마곡역 1번, 2번 출구를 통해 원그로브와 직접 연결 5호선 이용 시",
          subtitle: "김포국제공항에서 약 5분, 광화문역에서 약 35분 소요",
        },
        {
          badge: "9호선",
          badgeColor: "#AA9872",
          title: "마곡나루역에서 원그로브까지 도보 6분",
          subtitle:
            "9호선 이용 시 여의도역에서 약 20분, 도심공항터미널(삼성역)에서 약 35분 소요",
        },
        {
          badge: "공항철도",
          badgeColor: "#63BEDF",
          title: "마곡나루역에서 원그로브까지 도보 6분",
          subtitle:
            "공항철도 이용 시 인천국제공항에서 약 35분, 서울역에서 약 26분 소요",
        },
      ],
    },
  ];

  return (
    <div className="mx-auto">
      <KeyVisual data={aboutData} />
      <div>
        <Tab tabData={tabData}></Tab>
      </div>
      <div className="mt-[78px] xl:mt-[180px] px-[20px]">
        <BottomList data={aboutData.banner} title={aboutData.listTitle} />
      </div>
      <div className="mt-[60px] xl:mt-[180px]">
        <LineBanner data={aboutData.lineBanner} />
      </div>
    </div>
  );
}

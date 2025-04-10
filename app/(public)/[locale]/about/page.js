import { getTranslations } from 'next-intl/server';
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
      src: "/images/about/img_gettinghere_bg.png",
      alt: "Getting Here",
      title: "Getting Here",
      subtitle:
        "원그로브로 오시는 길을 안내해드립니다.",
      MoSubtitle:
        "원그로브로 오시는 길을 안내해드립니다.",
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
          text: (
            <>잔잔한 일상 속, 즐거움이 피어나는 순간</>
          ),
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 2,
          tag: "Press & Media",
          title: "In One Grove",
          text: (
            <>잔잔한 일상 속, 즐거움이 피어나는 순간</>
          ),
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 3,
          tag: "Press & Media",
          title: "In One Grove",
          text: (
            <>잔잔한 일상 속, 즐거움이 피어나는 순간</>
          ),
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 4,
          tag: "Event & Promotion",
          title: "In One Grove",
          text: (
            <>잔잔한 일상 속, 즐거움이 피어나는 순간</>
          ),
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 5,
          tag: "Event & Promotion",
          title: "In One Grove",
          text: (
            <>잔잔한 일상 속, 즐거움이 피어나는 순간</>
          ),
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 6,
          tag: "Press & Media",
          title: "In One Grove",
          text: (
            <>잔잔한 일상 속, 즐거움이 피어나는 순간</>
          ),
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
        description: "새로운 차원의 업무 경험을 제공하는 프라임 오피스/유니크 비즈니스 클러스터\n 특별한 라이프 스타일을 경험할 수 있는 새로운 공간, 원그로브에 대해 더 자세히 알아보세요.",
        button: "Download Brochure",
        url: "/"
      }
    },
    outdoor: {
      img: {
        src: "/images/work/img_outdoor_bg.png",
        alt: "OUTDOOR SPACE",
        title: "OUTDOOR SPACE",
        subtitle: "도심 속에서 누리는 편안한 휴식 공간",
        MoSubtitle: "도심 속에서 누리는 편안한 휴식 공간",
        description: "약 2,300평 규모의 중앙정원은 이용객에게 휴식공간이 되어주는 동시에 쾌적한 업무환경을 조성하며,\n작은 숲을 모티브로 한 약 700평 규모의 선큰가든은 도심 속 자연을 선사합니다.",
        button: "Read more",
        url: "/"
      }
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
      ],
    },
    lineBanner: {
      src: "/images/lifestyle/linebanner.png",
      alt: "lifestyle",
      title: "Enhancing your Work and Life in One Grove",
      desc: "지금, 원그로브에 일상의 가치를 새롭게 만나보세요!",
      url: "/",
    },
  };

  const tabData = [
    {
      id: 0,
      value: "subway",
      title: "지하철",
      contents: <div>지하철 내용</div>,
    },
    {
      id: 1,
      value: "bus",
      title: "버스",
      contents: <div>버스 내용</div>,
    },
    {
      id: 2,
      value: "bysicle",
      title: "자전거",
      contents: <div>자전거 내용</div>,
    },
  ];


  return (
    <div className="mx-auto">
      <KeyVisual data={aboutData} />
      <div>
        <Tab tabData={tabData}></Tab>
      </div>
      <div className="mt-[78px] xl:mt-[180px] px-[20px]">
        <BottomList
          data={aboutData.banner}
          title={aboutData.listTitle}
        />
      </div>
      <div className="mt-[60px] xl:mt-[180px]">
        <LineBanner data={aboutData.lineBanner} />
      </div>
    </div>
  );
}

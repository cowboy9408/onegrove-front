import { getTranslations } from "next-intl/server";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import FullImage from "@/app/components/work/FullImage/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";

export default async function workPage({ params }) {
  const t = await getTranslations();
  const { locale } = params;
  const workData = {
    img: {
      src: "/images/work/bg_work.png",
      alt: "WORK",
      title: "WORK",
      subtitle:
        "원그로브만의 웅장함은 마곡지구의 문을 여는 새로운 풍경을 만들어 냅니다.\n 국내 최대 규모의 오피스, 프리미엄 어메니티, 숨과 정원, 쇼핑몰이 어우러진 새로운 오피스 라이프 스타일을 경험할 수 있습니다.",
      MoSubtitle:
        "원그로브만의 웅장함은 마곡지구의 문을 여는\n 새로운 풍경을 만들어 냅니다.\n 국내 최대 규모의 오피스, 프리미엄 어메니티, 숨과 정원,\n 쇼핑몰이 어우러진 새로운 오피스 라이프 스타일을\n 경험할 수 있습니다.",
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
        {
          id: 3,
          tag: "Press & Media",
          title: "In One Grove",
          text: <>일과 쉼이 공존하는 새로운 오피스 라이프스타일</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 4,
          tag: "Event & Promotion",
          title: "In One Grove",
          text: <>일과 쉼이 공존하는 새로운 오피스 라이프스타일</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 5,
          tag: "Event & Promotion",
          title: "In One Grove",
          text: <>일과 쉼이 공존하는 새로운 오피스 라이프스타일</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 6,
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
      src: "/images/main/linebanner.png",
      alt: "lifestyle",
      title: "Enhancing Your Work and Life in One Grove",
      desc: "지금, 원그로브에 일상의 가치를 새롭게 만나보세요!",
      url: "/about",
    },
  };

  return (
    <div className="mx-auto">
      <KeyVisual data={workData} />
      <div className="bg-white">
        <div className="w-full mx-auto xl:max-w-[1760px] box-border">
          <InOnegrove data={workData} />
        </div>
        <div>
          <FullImage data={workData.leasing} />
        </div>
        <div>
          <FullImage data={workData.outdoor} />
        </div>
        <div className="mt-[60px] xl:mt-[120px] px-[20px] lg:px-[30px] lg:max-w-[1260px] lg:mx-auto">
          <BottomList data={workData.banner} title={workData.listTitle} />
        </div>
        <div className="mt-[60px] xl:mt-[180px]">
          <LineBanner data={workData.lineBanner} />
        </div>
      </div>
    </div>
  );
}

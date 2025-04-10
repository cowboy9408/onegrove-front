import { useTranslations } from "next-intl";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import ListCol4 from "@/app/components/common/ListCol4/page";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";


export default function workPage({ params }) {
  const t = useTranslations();
  const { locale } = params;
  const workData = {
    img: {
      src: "/images/work/work_bg.png",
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
    listTitle: "Walk, shop, eat and drink in One Grove",
    list2: [
      {
        id: 1,
        title: "VIPS",
        img: "/images/lifestyle/list-img-01.png",
      },
      {
        id: 2,
        title: "ZARA",
        img: "/images/lifestyle/list-img-02.png",
      },
      {
        id: 3,
        title: "LUSH",
        img: "/images/lifestyle/list-img-03.png",
      },
      {
        id: 4,
        title: "MUJI",
        img: "/images/lifestyle/list-img-04.png",
      },
      {
        id: 5,
        title: "NIKE",
        img: "/images/lifestyle/list-img-05.png",
      },
      {
        id: 6,
        title: "CARTIER",
        img: "/images/lifestyle/list-img-06.png",
      },
      {
        id: 7,
        title: "THE NORTHFACE",
        img: "/images/lifestyle/list-img-07.png",
      },
      {
        id: 8,
        title: "디라이프스타일키친",
        img: "/images/lifestyle/list-img-08.png",
      },
      {
        id: 9,
        title: "AESOP",
        img: "/images/lifestyle/list-img-09.png",
      },
      {
        id: 10,
        title: "BURGERKING",
        img: "/images/lifestyle/list-img-010.png",
      },
      {
        id: 11,
        title: "DIOR",
        img: "/images/lifestyle/list-img-011.png",
      },
      {
        id: 12,
        title: "MIXXO",
        img: "/images/lifestyle/list-img-012.png",
      },
      {
        id: 13,
        title: "APPLE",
        img: "/images/lifestyle/list-img-013.png",
      },
      {
        id: 14,
        title: "ABC MART",
        img: "/images/lifestyle/list-img-014.png",
      },
      {
        id: 15,
        title: "NEW BALANCE",
        img: "/images/lifestyle/list-img-015.png",
      },
      {
        id: 16,
        title: "VERTE",
        img: "/images/lifestyle/list-img-016.png",
      },
    ],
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


  return (
    <div className="mx-auto">
      <KeyVisual data={workData} />
      <div className="w-full mx-auto xl:max-w-[1760px] box-border">
        <InOnegrove data={workData} />
      </div>
      <div className="mt-[78px] xl:mt-[180px] px-[20px]">
        <BottomList
          data={workData.banner}
          title={workData.listTitle}
        />
      </div>
      <div className="mt-[60px] xl:mt-[180px]">
        <LineBanner data={workData.lineBanner} />
      </div>
    </div>
  );
}

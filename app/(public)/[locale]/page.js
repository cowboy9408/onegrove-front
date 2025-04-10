import { useTranslations } from "next-intl";
import KeyVisual from "@/app/components/main/KeyVisual/page";
import Whatson from "@/app/components/main/Whatson/page";
import InOnegrove from "@/app/components/main/InOnegrove/page";
import Works from "@/app/components/main/Works/page";
import BigBanner from "@/app/components/common/BigBanner/page";
import LineBanner from "@/app/components/common/LineBanner/page";

export default function MainPage({ params }) {
  const t = useTranslations();
  const { locale } = params;

  const mainData = {
    keyvisual: {
      src: "/images/main/img_main_visual.png",
      alt: t("mainPage.keyvisual.title"),
      title: t("mainPage.keyvisual.title"),
      subtitle: t("mainPage.keyvisual.subtitle"),
    },
    whatson: {
      src: "/images/main/img_main_whatson.png",
      alt: t("mainPage.keyvisual.title"),
      title: t("mainPage.whatson.title"),
      subtitle: <>{t("mainPage.whatson.subtitle")}</>,
      slideData: [
        {
          id: 1,
          tag: "Event & Promotion",
          title: "Get Your Own Bottle!",
          text: (
            <>
              원그로브 프리오픈 기간 동안 방문하시는 고객
              <br />
              매일 선착순 100명에게 스탠리 텀블러를 선물로 드립니다.
            </>
          ),
          img: "/images/main/icon_whatson_listimg1.png",
        },
        {
          id: 2,
          tag: "Press & Media",
          title: "원그로브를 가장 빠르게 만나는 법",
          text: (
            <>
              인스타그램에서도 원그로브 이야기는 계속됩니다.
              <br />이 숲에서 일어나는 크고 작은 이벤트를 가장 먼저 만나보세요!
            </>
          ),
          img: "/images/main/icon_whatson_listimg2.png",
        },
        {
          id: 3,
          tag: "Press & Media",
          title: "원그로브를 가장 빠르게 만나는 법",
          text: (
            <>
              인스타그램에서도 원그로브 이야기는 계속됩니다.
              <br />이 숲에서 일어나는 크고 작은 이벤트를 가장 먼저 만나보세요!
            </>
          ),
          img: "/images/main/icon_whatson_listimg2.png",
        },
        {
          id: 4,
          tag: "Event & Promotion",
          title: "Get Your Own Bottle!",
          text: (
            <>
              원그로브 프리오픈 기간 동안 방문하시는 고객
              <br />
              매일 선착순 100명에게 스탠리 텀블러를 선물로 드립니다.
            </>
          ),
          img: "/images/main/icon_whatson_listimg1.png",
        },
        {
          id: 5,
          tag: "Event & Promotion",
          title: "Get Your Own Bottle!",
          text: (
            <>
              원그로브 프리오픈 기간 동안 방문하시는 고객
              <br />
              매일 선착순 100명에게 스탠리 텀블러를 선물로 드립니다.
            </>
          ),
          img: "/images/main/icon_whatson_listimg1.png",
        },
        {
          id: 6,
          tag: "Press & Media",
          title: "원그로브를 가장 빠르게 만나는 법",
          text: (
            <>
              인스타그램에서도 원그로브 이야기는 계속됩니다.
              <br />이 숲에서 일어나는 크고 작은 이벤트를 가장 먼저 만나보세요!
            </>
          ),
          img: "/images/main/icon_whatson_listimg2.png",
        },
      ],
    },
    works: {
      src: "/images/main/img_main_whatson.png",
      alt: "Work in Excellence",
      title: "Work in Excellence",
      subtitle: (
        <>
          일과 휴식의 경계가 자유로이 어우러진, 새로운 차원의 오피스
          라이프스타일이 시작됩니다
        </>
      ),
      slideData: [
        {
          id: 1,
          title: "VIPS",
          text: <>캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에 </>,
          img: "/images/main/icon_works_listimg1.png",
        },
        {
          id: 2,
          title: "챔피온 더 블랙벨트",
          text: <>캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에 </>,
          img: "/images/main/icon_works_listimg2.png",
        },
        {
          id: 3,
          title: "디라이프스타일키친",
          text: <>캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에 </>,
          img: "/images/main/icon_works_listimg3.png",
        },
        {
          id: 4,
          title: "디라이프스타일키친",
          text: <>캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에 </>,
          img: "/images/main/icon_works_listimg4.png",
        },
        {
          id: 5,
          title: "디라이프스타일키친",
          text: <>캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에 </>,
          img: "/images/main/icon_works_listimg5.png",
        },
      ],
    },
    inOnegrove: {
      src: "/images/main/img_main_whatson.png",
      alt: "Walk, shop, eat and drink in One Grove",
      title: "Walk, shop, eat and drink in One Grove",
      subtitle: (
        <>잔잔한 일상 속, 즐거움이 피어나는 순간을 원그로브가 함께합니다.</>
      ),
      slideData: [
        {
          id: 1,
          title: "VIPS",
          text: <>캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에 </>,
          img: "/images/main/icon_inonegrove_listimg1.png",
        },
        {
          id: 2,
          title: "챔피온 더 블랙벨트",
          text: <>캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에 </>,
          img: "/images/main/icon_inonegrove_listimg2.png",
        },
        {
          id: 3,
          title: "디라이프스타일키친",
          text: <>캐나다 프리미엄 커피 브랜드 팀홀튼이 원그로브에 </>,
          img: "/images/main/icon_inonegrove_listimg3.png",
        },
      ],
    },
    banner: {
      src: "/images/lifestyle/banner.png",
      alt: "lifestyle",
      title: "New to One Grove",
      semiTitle: "4월 25일, \n" + "교보문고가 원그로브에 문을 엽니다",
      description:
        "책장 너머 정원이 보이는 서재에서\n" +
        "일상이 특별해지는 경험을 누려보세요",
      url: "/",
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
    <div className="mx-auto xl:min-w-[1280px] xl:px-0 ">
      <KeyVisual data={mainData} />
      <Whatson data={mainData} />
      <InOnegrove data={mainData} />
      <Works data={mainData} />
      <BigBanner data={mainData.banner} />
      <div className="mt-[60px] xl:mt-[180px]">
        <LineBanner data={mainData.lineBanner} />
      </div>
    </div>
  );
}

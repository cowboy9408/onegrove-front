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
      src: "/images/main/img_main_visual1.png",
      alt: t("mainPage.keyvisual.title"),
      title: t("mainPage.keyvisual.title"),
      subtitle: t("mainPage.keyvisual.subtitle"),
    },
    whatson: {
      src: "/images/main/img_main_whatson1.png",
      alt: t("mainPage.keyvisual.title"),
      title: t("mainPage.whatson.title"),
      subtitle: <>{t("mainPage.whatson.subtitle")}</>,
      slideData: [
        {
          id: 1,
          tag: "Event & Promotion",
          title: "버거킹, 오픈 기념 쿠폰을 드려요",
          text: (
            <>불맛, 드디어 마곡 원그로브에 상륙. 버거는 굽는 겁니다.</>
          ),
          img: "/images/main/img_whatson_list_1.png",
          link: "/lifestyle/2",
        },
        {
          id: 2,
          tag: "Stories of One Grove",
          title: "당신의 가능성이 자라나는 숲, 원그로브",
          text: (
            <>
              서울의 서남부, 마곡에 위치한 원그로브(One Grove)는 국내 최대 
              규모의 오피스와 리테일, 풍부한 녹지를 아우르는 복합공간이에요.
            </>
          ),
          img: "/images/main/img_whatson_list_2.png",
          link: "/whatson/details/3",
        },
      ],
    },
    inOnegrove: {
      src: "/images/main/img_main_whatson.png",
      alt: "Walk, shop, eat and drink in One Grove",
      title: "Walk, shop, eat and drink in One Grove",
      subtitle: (
        <>일도 산책도 쇼핑도 함께, 오직 원그로브에서</>
      ),
      slideData: [
        {
          id: 1,
          title: "빕스",
          text: <>프리미엄 스테이크 & 시즈널 샐러드 바</>,
          img: "/images/main/img_inonegrove_list1.png",
          link: "/lifestyle/3",
        },
        {
          id: 2,
          title: "팀홀튼",
          text: <>60여 년 동안 사랑받아 온 캐나디안 커피 하우스</>,
          img: "/images/main/img_inonegrove_list2.png",
          link: "/lifestyle/6",
        },
        {
          id: 3,
          title: "챔피언더블랙벨트",
          text: <>와일드한 에너지 가득한 어린이 전용 실내 놀이터</>,
          img: "/images/main/img_inonegrove_list3.png",
          link: "/lifestyle/5",
        },
      ],
    },
    works: {
      src: "/images/main/img_main_whatson.png",
      alt: "Work in Excellence",
      title: "Work in Excellence",
      subtitle: (
        <>일과 쉼이 공존하는 새로운 오피스 라이프스타일</>
      ),
      slideData: [
        {
          id: 1,
          img: "/images/main/img_works_list1.png",
        },
        {
          id: 2,
          img: "/images/main/img_works_list2.png",
        },
        {
          id: 3,
          img: "/images/main/img_works_list3.png",
        },
        {
          id: 4,
          img: "/images/main/img_works_list4.png",
        },
        {
          id: 5,
          img: "/images/main/img_works_list5.png",
        },
      ],
    },
    banner: {
      src: "/images/main/banner.png",
      alt: "lifestyle",
      title: "New to One Grove",
      semiTitle: "4월 25일, \n" + "교보문고가 원그로브에 문을 엽니다",
      description:
        '"사람은 책을 만들고, 책은 사람을 만든다"\n 서점 너머 정원이 보이는 교보문고로 초대합니다.',
      url: "/whatson/details/1",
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
    <div className="relative mx-auto xl:min-w-[1280px] xl:px-0 ">
      <KeyVisual data={mainData} />
      <div className="bg-white">
        <Whatson data={mainData} />
        <InOnegrove data={mainData} />
        <Works data={mainData} />
        <BigBanner data={mainData.banner} />
        <div className="mt-[60px] xl:mt-[120px]">
          <LineBanner data={mainData.lineBanner} />
        </div>
      </div>
    </div>
  );
}

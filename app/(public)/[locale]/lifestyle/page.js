"use client";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import { useTranslations } from "next-intl";
import ListCol4 from "@/app/components/common/ListCol4/page";
import BigBanner from "@/app/components/common/BigBanner/page";



export default function lifeStylePage({params}) {
  const t = useTranslations();
  const {locale} = params;

  const lifeStyleData = {
    img: {
      src: "/images/lifestyle/lifestyle_bg.png",
      src2: `/images/lifestyle/lifestyle_bg_${locale}.png`, // locales 경로 예시
      alt: "lifestyle",
      title: t("lifeStyle.title"),
      subtitle: t("lifeStyle.subtitle")
    },
    list: [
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
      src: "/images/lifestyle/banner.png",
      alt: "lifestyle",
      title: "New to One Grove",
      semiTitle: "4월 25일, \n" + "교보문고가 원그로브에 문을 엽니다",
      description:
        "책장 너머 정원이 보이는 서재에서\n" +
        "일상이 특별해지는 경험을 누려보세요",
      url: "/",
    },
  };
  return (
    <div className="mx-auto">
      <KeyVisual data={lifeStyleData} />
      <div className="lg:px-[100px] lg:mt-20">
        <ListCol4 data={lifeStyleData.list} />
      </div>
      <BigBanner data={lifeStyleData.banner} />
    </div>
  );
}

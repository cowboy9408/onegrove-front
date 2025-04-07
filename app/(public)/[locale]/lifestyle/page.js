import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import ListCol4 from "@/app/components/common/ListCol4/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";

const lifeStyleData = {
  img: {
    src: "/images/lifestyle/lifestyle_bg.png",
    alt: "lifestyle",
    title: "Lifestyle",
    subtitle: "편안한 쇼핑과 휴식을 제공하는 복합공간",
  },
  listTitle: "Walk, shop, eat and drink in One Grove",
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

export default function lifeStylePage() {
  return (
    <div className="mx-auto">
      <KeyVisual data={lifeStyleData} />

      <div className="lg:px-[100px] lg:mt-20">
        <h3 className="text-title1 font-chap font-normal text-center text-themeBlack   ">
          {lifeStyleData.listTitle}
        </h3>
        <div className="lg:mt-[120px]">
          <ListCol4 data={lifeStyleData.list} />
        </div>
      </div>
      <h3 className="font-chap text-center lg:mt-[180px]">
        {lifeStyleData.listTitle}
      </h3>
      <div className="mt-[80px]">
        <BottomList data={lifeStyleData.banner} />
      </div>
      <div className="mt-[180px]">
        <LineBanner data={lifeStyleData.lineBanner} />
      </div>
    </div>
  );
}

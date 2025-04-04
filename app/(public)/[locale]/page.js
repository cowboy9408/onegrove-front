import { useTranslations } from "next-intl";
import KeyVisual from "@/app/components/main/KeyVisual/page";
import Whatson from "@/app/components/main/Whatson/page";



const mainData = {
  img: {
    src: "/images/main/img_main_visual.png",
    alt: "onegrove",
    title: "onegrove",
    subtitle: "당신의 일상을 바꾸어줄, 하나의 숲",
  },
  whatson: {
    src: "/images/main/img_main_whatson.png",
    alt: "What’s On",
    title: "What’s On",
    subtitle: <>당신의 특별한 하루를 위한 숲, 원그로브가 5월에 열립니다.<br />도시 한가운데 숨어있는 이 숲에서 매일 조금씩 즐거워지는 일상을 경험해보세요.</>,
    slideData: [
      {
        id: 1,
        tag: "Event & Promotion",
        title: "Get Your Own Bottle!",
        text: <>원그로브 프리오픈 기간 동안 방문하시는 고객<br />매일 선착순 100명에게 스탠리 텀블러를 선물로 드립니다.</>,
        img: "/images/main/icon_whatson_listimg1.png",
      },
      {
        id: 2,
        tag: "Press & Media",
        title: "원그로브를 가장 빠르게 만나는 법",
        text: <>인스타그램에서도 원그로브 이야기는 계속됩니다.<br />이 숲에서 일어나는 크고 작은 이벤트를 가장 먼저 만나보세요!</>,
        img: "/images/main/icon_whatson_listimg2.png",
      },
      {
        id: 3,
        tag: "Press & Media",
        title: "원그로브를 가장 빠르게 만나는 법",
        text: <>인스타그램에서도 원그로브 이야기는 계속됩니다.<br />이 숲에서 일어나는 크고 작은 이벤트를 가장 먼저 만나보세요!</>,
        img: "/images/main/icon_whatson_listimg2.png",
      },
      {
        id: 4,
        tag: "Event & Promotion",
        title: "Get Your Own Bottle!",
        text: <>원그로브 프리오픈 기간 동안 방문하시는 고객<br />매일 선착순 100명에게 스탠리 텀블러를 선물로 드립니다.</>,
        img: "/images/main/icon_whatson_listimg1.png",
      },
      {
        id: 5,
        tag: "Event & Promotion",
        title: "Get Your Own Bottle!",
        text: <>원그로브 프리오픈 기간 동안 방문하시는 고객<br />매일 선착순 100명에게 스탠리 텀블러를 선물로 드립니다.</>,
        img: "/images/main/icon_whatson_listimg1.png",
      }
    ]
  },
};

export default function MainPage({params}) {
  const t = useTranslations();
  const {locale} = params;
  return (
      <div className="mx-auto lg:min-w-[1280px] lg:px-0 ">
        <KeyVisual data={mainData} />
        <Whatson data={mainData} />

        <div>{locale}</div>
      </div>
    );
}

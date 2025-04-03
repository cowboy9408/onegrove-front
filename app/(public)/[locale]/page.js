import { useTranslations } from "next-intl";
import KeyVisual from "@/app/components/main/KeyVisual/page";



const mainData = {
  img: {
    src: "/images/main/img_main_visual.png",
    alt: "onegrove",
    title: "onegrove",
    subtitle: "당신의 일상을 바꾸어줄, 하나의 숲",
  },
};

export default function MainPage({params}) {
  const t = useTranslations();
  const {locale} = params;
  return (
      <div className="mx-auto lg:min-w-[1280px] lg:px-0 ">
        <KeyVisual data={mainData} />
        <div>{locale}</div>
      </div>
    );
}

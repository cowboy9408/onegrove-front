import KeyVisual from "@/app/components/common/KeyVisual/page";
import Pagination from "@/app/components/common/Pagination/page";
import ListCol4 from "@/app/components/common/ListCol4/page";
import BigBanner from "@/app/components/common/BigBanner/page";
import LineBanner from "@/app/components/common/lineBanner/page";

const guideData = {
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

export default function Banner() {
  return (
    <>
      <div className="">
        <BigBanner data={guideData.banner} />
        <LineBanner data={guideData.banner} />
      </div>
    </>
  );
}

import { getTranslations } from "next-intl/server";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import FullImage from "@/app/components/work/FullImage/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import Tab from "@/app/components/common/Tab/Tab";

export default async function aboutPage({ params }) {
  const dict = await getTranslations();
  const { locale } = params;
  const aboutData = {
    mainImg: {
      src: "/images/about/bg_gettinghere.png",
      alt: dict("about.title"),
      title: dict("about.title"),
      subtitle: <>{dict("about.subtitle")}</>,
      MoSubtitle: <>{dict("about.subtitle")}</>,
    },
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("about.lineBanner.title"),
      title: dict("about.lineBanner.title"),
      desc: dict("about.lineBanner.desc"),
      url: "/about",
    },
  };

  const tabData = [
    {
      id: 0,
      value: "subway",
      title: dict("about.tabData.1.title"),
      map: dict("about.tabData.1.map"),
      contents: [
        {
          badge: dict("about.tabData.1.contents.1.badge"),
          badgeColor: dict("about.tabData.1.contents.1.badgeColor"),
          title: <>{dict("about.tabData.1.contents.1.title")}</>,
          subtitle: <>{dict("about.tabData.1.contents.1.subtitle")}</>,
        },
        {
          badge: dict("about.tabData.1.contents.2.badge"),
          badgeColor: dict("about.tabData.1.contents.2.badgeColor"),
          title: <>{dict("about.tabData.1.contents.2.title")}</>,
          subtitle: <>{dict("about.tabData.1.contents.2.subtitle")}</>,
        },
        {
          badge: dict("about.tabData.1.contents.3.badge"),
          badgeColor: dict("about.tabData.1.contents.3.badgeColor"),
          title: <>{dict("about.tabData.1.contents.3.title")}</>,
          subtitle: <>{dict("about.tabData.1.contents.3.subtitle")}</>,
        },
      ],
    },
    {
      id: 1,
      value: "bus",
      title: dict("about.tabData.2.title"),
      map: dict("about.tabData.2.map"),
      contents: [
        {
          badge: dict("about.tabData.2.contents.1.badge"),
          badgeColor: dict("about.tabData.2.contents.1.badgeColor"),
          title: <>{dict("about.tabData.2.contents.1.title")}</>,
          subtitle: <>{dict("about.tabData.2.contents.1.subtitle")}</>,
        },
      ],
    },
    {
      id: 2,
      value: "bicycle",
      title: dict("about.tabData.3.title"),
      map: dict("about.tabData.3.map"),
      contents: [
        {
          badge: dict("about.tabData.3.contents.1.badge"),
          badgeColor: dict("about.tabData.3.contents.1.badgeColor"),
          title: <>{dict("about.tabData.3.contents.1.title")}</>,
          subtitle: <>{dict("about.tabData.3.contents.1.subtitle")}</>,
        },
      ],
    },
  ];

  return (
    <div className="mx-auto">
      <KeyVisual data={aboutData} />
      <div className="bg-white">
        <Tab tabData={tabData}></Tab>
        {/* <div className="mt-[78px] xl:mt-[180px] px-[20px]">
          <BottomList data={aboutData.banner}
            title={dict(`bottomList.listData.title`)}
            subtitle={dict(`bottomList.listData.listSubTitle`)}
          />
        </div> */}
        <div className="mt-[80px] xl:mt-[150px]">
          <LineBanner data={aboutData.lineBanner} />
        </div>
      </div>
    </div>
  );
}

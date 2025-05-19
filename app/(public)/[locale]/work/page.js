import { getTranslations } from "next-intl/server";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import FullImage from "@/app/components/work/FullImage/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import React from "react";

export default async function workPage({ params }) {
  const dict = await getTranslations();
  const { locale } = params;
  const workData = {
    mainImg: {
      src: "/images/work/bg_work.png",
      alt: dict("work.title"),
      title: dict("work.title"),
      subtitle: <>{dict("work.subtitle")}</>,
      MoSubtitle: <>{dict("work.MoSubtitle")}</>,
    },
    list: {
      slideData: [
        {
          id: 1,
          tag: dict("work.list.1.tag"),
          title: dict("work.list.1.title"),
          text: <>{dict("work.list.1.text")}</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 2,
          tag: dict("work.list.2.tag"),
          title: dict("work.list.2.title"),
          text: <>{dict("work.list.2.text")}</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 3,
          tag: dict("work.list.1.tag"),
          title: dict("work.list.1.title"),
          text: <>{dict("work.list.1.text")}</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 4,
          tag: dict("work.list.2.tag"),
          title: dict("work.list.2.title"),
          text: <>{dict("work.list.2.text")}</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 5,
          tag: dict("work.list.1.tag"),
          title: dict("work.list.1.title"),
          text: <>{dict("work.list.1.text")}</>,
          img: "/images/work/img_listimg1.png",
        },
        {
          id: 6,
          tag: dict("work.list.2.tag"),
          title: dict("work.list.2.title"),
          text: <>{dict("work.list.2.text")}</>,
          img: "/images/work/img_listimg1.png",
        },
      ],
    },
    leasing: {
      img: {
        src: "/images/work/img_leasing_bg.png",
        src2: "/images/work/img_leasing_bg2.png",
        alt: dict("work.leasing.title"),
        title: dict("work.leasing.title"),
        subtitle: <>{dict("work.leasing.subtitle")}</>,
        MoSubtitle: <>{dict("work.leasing.subtitle")}</>,
        description: <>{dict("work.leasing.description")}</>,
        MoDescription: <>{dict("work.leasing.description")}</>,
        button: dict("work.leasing.button"),
        url: dict("work.leasing.download"),
      },
    },
    outdoor: {
      img: {
        src: "/images/work/img_outdoor_bg.png",
        src2: "/images/work/img_outdoor_bg2.png",
        alt: dict("work.outdoor.title"),
        title: dict("work.outdoor.title"),
        subtitle: <>{dict("work.outdoor.subtitle")}</>,
        MoSubtitle: <>{dict("work.outdoor.subtitle")}</>,
        description: <>{dict("work.outdoor.description")}</>,
        MoDescription: <>{dict("work.outdoor.description")}</>,
        button: dict("work.outdoor.button"),
        url: "/",
      },
    },
    bottomList: {
      listTitle: <>{dict(`bottomList.listData.listTitle`)}</>,
      listSubTitle: <>{dict(`bottomList.listData.listSubTitle`)}</>,
      list: [
        {
          //디-라이프스타일
          id: 2,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list2.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.2.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.2.desc`)}</>,
          url: "/whatson/2",
        },

        {
          // 라운지엑스
          id: 5,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list5.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.5.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.5.desc`)}</>,
          url: "/whatson/5",
        },
      ],
    },
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("work.lineBanner.title"),
      title: dict("work.lineBanner.title"),
      desc: <>{dict("work.lineBanner.desc")}</>,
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
        <div className="mt-[80px] xl:mt-[150px] px-0 lg:px-[30px] lg:max-w-[1260px] lg:mx-auto">
          <BottomList
            data={workData.bottomList}
            title={dict(`bottomList.listData.listTitle`)}
            subtitle={dict(`bottomList.listData.listSubTitle`)}
          />
        </div>
        <div className="mt-[80px] xl:mt-[150px]">
          <LineBanner data={workData.lineBanner} />
        </div>
      </div>
    </div>
  );
}

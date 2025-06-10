"use client";

import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button, Popover } from "antd";
import bike from "@images/whatson/neighborhood/icon/ic_bike.svg";
import car from "@images/whatson/neighborhood/icon/ic_car.svg";
import walk from "@images/whatson/neighborhood/icon/ic_walk.svg";
import subway from "@images/whatson/neighborhood/icon/ic_subway.svg";
import question from "@images/whatson/neighborhood/icon/question.svg";
import map from "@images/whatson/neighborhood/map-bg.jpg";
import Image from "next/image";
import "./style.scss";

export default function Neighborhood({ item }) {
  const dict = useTranslations();
  const [isMobile, setIsMobile] = useState(true);
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState("hover");
  const hide = () => {
    setOpen(false);
  };
  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };

  //mobile check
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobile(false);
      } else {
        setIsMobile(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (isMobile) {
      //mobile
      setTrigger("click");
    } else {
      //pc
      setTrigger("hover");
    }
  }, [isMobile]);

  const neighborhoodData = {
    mainImg: {
      src: "/images/lifestyle/kv.png",
      alt: "lifestyle",
      title: dict("whatsOnSubMain.neighborhood.title"),
      subtitle: dict("whatsOnSubMain.neighborhood.subTitle"),
    },

    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: "lifestyle",
      title: dict("lifeStyle.lineBanner.title"),
      desc: dict("lifeStyle.lineBanner.desc"),
      url: "/about",
    },
  };

  const iconImg = {
    walk: walk,
    car: car,
    subway: subway,
    bike: bike,
  };
  //popover contents
  const mapRule = dict
    .raw("whatsOnSubMain.neighborhood.mapRule")
    .map((item) => ({
      id: item?.value,
      name: item?.name,
      desc: item?.desc,
      img: iconImg[item?.value],
    }));

  // list map pin
  const mapList = dict
    .raw("whatsOnSubMain.neighborhood.mapList")
    .map((item) => ({
      id: item?.title,
      title: item?.title,
      vehicle: item?.vehicle?.map((jtem) => ({
        icon: iconImg[jtem?.name],
        active: jtem?.active,
      })),
    }));
  console.log(mapList, "maplist");
  return (
    <div className="mx-auto">
      <KeyVisual data={neighborhoodData} />
      <div className="content-wrap">
        <div className="w-full pt-[60px] lg:pt-[150px] mx-auto max-w-[1240px] px-5 box-border overflow-hidden">
          <h3 className="text-f24 lg:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-5 tracking-chap64">
            {dict("whatsOnSubMain.neighborhood.title")}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 lg:text-f18">
            {dict("whatsOnSubMain.neighborhood.listTitle")}
          </p>

          <div className="flex flex-wrap lg:mt-[58px]">
            <div className="max-w-[800px] w-full h-full flex-auto ">
              <Image
                src={map}
                alt={"map"}
                width={800}
                height={480}
                className={"w-full max-w-[800px]"}
              />
            </div>
            <div className="relative flex-1 lg:pt-[41px]">
              <Popover
                rootClassName="custom-popover"
                content={
                  <div className="flex flex-col gap-[11px]">
                    {mapRule.map((item) => (
                      <div className="flex items-center" key={item.id}>
                        <span className="flex items-center text-f12 font-semibold text-themeBlack min-w-[56px]">
                          <Image
                            src={item?.img}
                            alt={item.name}
                            width={20}
                            height={20}
                          />
                          <span className="ml-1">{item?.name}</span>
                        </span>
                        <span className="ml-3 text-f12 text-themeGray66">
                          {item?.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                }
                trigger={trigger}
                open={open}
                onOpenChange={handleOpenChange}
                arrow={false}
              >
                <Button type="button" className="custom-popover-button">
                  <div className="flex items-center gap-1">
                    <span className="text-f14 text-themeGray66">
                      {dict("whatsOnSubMain.neighborhood.popoutTxt")}
                    </span>
                    <Image
                      src={question}
                      width={18}
                      height={18}
                      alt={dict("whatsOnSubMain.neighborhood.popoutTxt")}
                      className="w-[18px] h-[18px]"
                    />
                  </div>
                </Button>
              </Popover>
              <ul className="box-border border-b border-themeWhite">
                {mapList.map((item) => (
                  <li key={item.id} className="border-t border-themeWhite">
                    <button
                      className="flex justify-between items-center w-full lg:p-[20px_12px] box-border  "
                      type="button"
                      onClick={() => {}}
                    >
                      <p>{item.title}</p>
                      <span className="flex gap-2 ">
                        {item?.vehicle?.map((jt, i) => (
                          <Image
                            src={jt?.icon}
                            alt={"icon"}
                            width={20}
                            height={20}
                            key={i}
                          />
                        ))}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul>
            <li></li>
          </ul>
        </div>
        <div className="w-full max-w-[1240px] px-5"></div>
      </div>
    </div>
  );
}

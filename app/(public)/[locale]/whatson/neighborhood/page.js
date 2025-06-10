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
import Image from "next/image";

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

  //import bike from "@images/whatson/neighborhood/icon/ic_bike.svg";
  // import car from "@images/whatson/neighborhood/icon/ic_car.svg";
  // import walk from "@images/whatson/neighborhood/icon/ic_walk.svg";
  // import subway from "@images/whatson/neighborhood/icon/ic_subway.svg";

  const imgArr = {
    walk: walk,
  };

  const mapRule = dict
    .raw("whatsOnSubMain.neighborhood.mapRule")
    .map((item) => ({
      id: item?.value,
      name: item?.name,
      desc: item?.desc,
      img: item?.value,
    }));

  return (
    <div className="mx-auto">
      <KeyVisual data={neighborhoodData} />
      <div className="content-wrap">
        <Popover
          rootClassName="custom-popover"
          content={
            <>
              {mapRule.map((item) => (
                <div className="flex items-center" key={item.id}>
                  <Image
                    src={item?.img}
                    alt={item.name}
                    width={20}
                    height={20}
                  />
                  <span className="mr-1 text-f12 font-semibold text-themeBlack">
                    {item?.name}
                  </span>
                  <span className="mr-3 text-f12 text-themeGray66">
                    {item?.desc}
                  </span>
                </div>
              ))}
            </>
          }
          trigger={trigger}
          open={open}
          onOpenChange={handleOpenChange}
          arrow={false}
        >
          <Button type="button" className="">
            <div className="flex items-center gap-1">
              <span>{dict("whatsOnSubMain.neighborhood.popoutTxt")}</span>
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
        <ul>
          <li></li>
        </ul>
      </div>
      <div className="w-full max-w-[1240px] px-5"></div>
    </div>
  );
}

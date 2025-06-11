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
import pin from "@images/whatson/neighborhood/icon/pin.svg";
import seoulPlant from "@images/whatson/neighborhood/seoulPlant.png";
import coexMagoc from "@images/whatson/neighborhood/coexMagoc.png";
import lgPark from "@images/whatson/neighborhood/lgPark.png";
import spaceK from "@images/whatson/neighborhood/spaceK.png";
import airport from "@images/whatson/neighborhood/airport.png";
import Image from "next/image";
import "./style.scss";

export default function Neighborhood({ item }) {
  const dict = useTranslations();
  const [isMobile, setIsMobile] = useState(true);
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState("hover");
  const [mapBg, setMapBg] = useState(map);
  const [mapValue, setMapValue] = useState("");
  const [isFading, setIsFading] = useState(false);
  const [opacity, setOpacity] = useState(1);

  //popover event ( todo hide 처리 할 건지 )
  const hide = () => {
    setOpen(false);
  };

  //popover open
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

  //mobile 감지 후 popover trigger 형식 변환
  useEffect(() => {
    if (isMobile) {
      //mobile
      setTrigger("click");
    } else {
      //pc
      setTrigger("hover");
    }
  }, [isMobile]);

  //  todo 추후 삭제 데이터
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

  // 공통 아이콘
  const iconImg = {
    walk: walk,
    car: car,
    subway: subway,
    bike: bike,
  };

  // 맵 이미지
  const mapBgImg = [
    { key: "seoulPlant", image: seoulPlant },
    { key: "coexMagoc", image: coexMagoc },
    { key: "lgPark", image: lgPark },
    { key: "spaceK", image: spaceK },
    { key: "airport", image: airport },
  ];

  //popover contents
  const mapRule = dict
    .raw("whatsOnSubMain.neighborhood.mapRule")
    .map((item) => ({
      id: item?.value,
      name: item?.name,
      desc: item?.desc,
      img: iconImg[item?.value],
    }));

  // list map pin list
  const mapList = dict
    .raw("whatsOnSubMain.neighborhood.mapList")
    .map((item) => ({
      id: item?.value,
      title: item?.title,
      vehicle: item?.vehicle?.map((jtem) => ({
        icon: iconImg[jtem?.name],
        active: jtem?.active,
      })),
    }));

  // 지도 기본 이미지
  const defaultMap = map; // 기본지도이미지

  //pin click event
  const pinClickHandler = (value) => {
    const selectedImage =
      mapBgImg.find((item) => item.key === value)?.image || defaultMap;
    setMapBg(mapValue === value ? defaultMap : selectedImage);
    setMapValue(mapValue === value ? null : value);
  };

  //img click event
  const handleImageClick = () => {
    if (mapBg !== defaultMap) {
      //
    }
  };

  useEffect(() => {
    console.log(mapBg, mapValue);
  }, [mapBg, mapValue]);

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
          {/*//pc버전*/}
          <div className="flex flex-wrap lg:mt-[58px]">
            <div className="relative max-w-[800px] w-full h-full flex-auto">
              <div className={`relative`}>
                <Image
                  src={mapBg}
                  alt={"map"}
                  width={800}
                  height={480}
                  className={`w-full max-w-[800px] z-0`}
                  onClick={handleImageClick}
                />
                <Image
                  src={defaultMap}
                  alt={"map"}
                  width={800}
                  height={480}
                  className={`w-full max-w-[800px] z-0 absolute top-0 left-0 -z-10`}
                  onClick={handleImageClick}
                />
              </div>

              {mapList.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={`pin-${index + 1}`}
                  onClick={() => {
                    pinClickHandler(item.id);
                  }}
                >
                  <Image src={pin} alt={"pin"} width={40} height={40} />
                  <span className="font-bold text-f12 text-themeblack">
                    {item?.title}
                  </span>
                </button>
              ))}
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
              {/*pc list todo 추후 window scroll 확인하기*/}
              <ul className="box-border border-b border-themeWhite max-h-[440px] overflow-y-auto">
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

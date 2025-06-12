"use client";

import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button, Modal, Popover } from "antd";
import { Swiper, SwiperSlide } from "swiper/react";
import bike from "@images/whatson/neighborhood/icon/ic_bike.svg";
import car from "@images/whatson/neighborhood/icon/ic_car.svg";
import walk from "@images/whatson/neighborhood/icon/ic_walk.svg";
import subway from "@images/whatson/neighborhood/icon/ic_subway.svg";
import question from "@images/whatson/neighborhood/icon/question.svg";
import map from "@images/whatson/neighborhood/map-bg.jpg";
import moMap from "@images/whatson/neighborhood/mo-map-bg.png";
import pin from "@images/whatson/neighborhood/icon/pin.svg";
import seoulPlant from "@images/whatson/neighborhood/seoulPlant.png";
import coexMagoc from "@images/whatson/neighborhood/coexMagoc.png";
import lgPark from "@images/whatson/neighborhood/lgPark.png";
import spaceK from "@images/whatson/neighborhood/spaceK.png";
import airport from "@images/whatson/neighborhood/airport.png";
import Image from "next/image";
import "./style.scss";
import SwiperCore from "swiper";
import { Navigation, Scrollbar, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";

export default function Neighborhood() {
  SwiperCore.use([Pagination]);
  const dict = useTranslations();
  const [isMobile, setIsMobile] = useState(true);
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState("hover");
  const [mapImg, setMapImg] = useState(null);
  const [mapValue, setMapValue] = useState("");
  const [hoverVal, setHoverVal] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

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

  // mobile swiper list
  const swiperSize = 3;
  const swiperItems = Array.from(
    { length: Math.ceil(mapList.length / swiperSize) },
    (_, index) => mapList.slice(index * swiperSize, (index + 1) * swiperSize),
  );
  // 지도 기본 이미지
  const defaultMap = map;

  //pin click event
  const pinClickHandler = (value) => {
    // const selectedImage = document.querySelector(`[data-map=${value}]`);
    // setMapImg(selectedImage);
    setMapValue(mapValue === value ? "" : value);
  };

  //img click event
  const handleImageClick = (val) => {
    setMapValue((prev) => prev === val && "");
  };

  //hover시 데이터 담김
  const pinEvent = (val) => {
    setMapValue(val);
  };

  //mapValue 변경 감지
  useEffect(() => {
    setHoverVal(mapValue);
  }, [mapValue]);

  //modal //todo 추후 작업 예정
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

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

          <div className="flex flex-wrap flex-col mt-10 lg:mt-[58px] lg:flex-row">
            {/*/pc버전 지도*/}
            <div className="hidden lg:flex w-full h-full flex-1 max-w-[calc(800/1200*100%)]">
              <div
                className={`relative map-wrap w-full h-full lg:max-w-[800px] lg:max-h-[480px] aspect-[800/480]`}
              >
                <Image
                  src={defaultMap}
                  alt={"map"}
                  width={800}
                  height={480}
                  className={`w-full lg:max-w-[800px] absolute top-0 left-0 z-10`}
                />
                {mapList.map((item) => (
                  <Image
                    src={mapBgImg.find((it) => it.key === item?.id)?.image}
                    alt={item?.title}
                    width={800}
                    height={480}
                    key={item.id}
                    data-map={item?.id}
                    className={`absolute top-0 left-0 z-20 opacity-0 ${hoverVal === item?.id ? "fade-in" : "fade-out"}`}
                    onClick={() => {
                      handleImageClick(item?.id);
                    }}
                  />
                ))}

                {mapList.map((item, index) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`pin-${index + 1} z-30`}
                    onClick={(e) => {
                      e.preventDefault();
                      showModal();
                      pinClickHandler(item.id);
                    }}
                    onMouseEnter={() => pinEvent(item.id)}
                    onMouseLeave={() => pinEvent("")}
                  >
                    <Image src={pin} alt={"pin"} width={40} height={40} />
                    <span className="font-bold text-f12 text-themeblack">
                      {item?.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            {/*mo버전 지도*/}
            <div className="relative w-full h-full flex-1 lg:hidden block ">
              <Image
                src={moMap}
                alt={"map"}
                width={320}
                height={192}
                className={`w-full block h-full`}
              />
            </div>
            <div className="relative flex-1 w-full max-w-full lg:max-w-[calc(400/1200*100%)] mt-6 lg:mt-0 lg:pt-[41px] lg:pl-3 pt-[30px] ">
              <Popover
                rootClassName="custom-popover"
                content={
                  <div className="flex flex-col gap-3 lg:gap-[11px]">
                    {mapRule.map((item) => (
                      <div className="flex items-center" key={item.id}>
                        <span className="flex items-center text-f12 font-semibold text-themeBlack min-w-[56px]">
                          <Image
                            src={item?.img}
                            alt={item.name}
                            width={20}
                            height={20}
                            className="w-4 h-4 lg:w-5 lg:h-5"
                          />
                          <span className="ml-1 text-f12 font-bold">
                            {item?.name}
                          </span>
                        </span>
                        <span className="ml-3 text-f12 text-themeGray66">
                          {item?.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                }
                trigger={trigger}
                placement="bottomRight"
                open={open}
                onOpenChange={handleOpenChange}
                arrow={false}
              >
                <Button type="button" className="custom-popover-button">
                  <div className="flex items-center gap-1">
                    <span className="text-f12 lg:text-f14 text-themeGray66">
                      {dict("whatsOnSubMain.neighborhood.popoutTxt")}
                    </span>
                    <Image
                      src={question}
                      width={18}
                      height={18}
                      alt={dict("whatsOnSubMain.neighborhood.popoutTxt")}
                      className="w-[14px] h-[14px] lg:w-[18px] lg:h-[18px]"
                    />
                  </div>
                </Button>
              </Popover>
              {/*pc list todo 추후 window scroll 확인하기*/}
              <ul
                className="box-border border-b border-themeWhite max-h-[440px]
               w-full overflow-y-auto hidden lg:block "
              >
                {mapList.map((item) => (
                  <li key={item.id} className="border-t border-themeWhite">
                    <button
                      className={`
                      flex justify-between items-center w-full box-border lg:p-[20px_12px]   hover:bg-themeWhite transition-all duration-300 hover:transition-all hover:duration-300
                      ${hoverVal === item?.id ? "bg-themeWhite transition-all duration-300" : "bg-white transition-all duration-300"} 
                      `}
                      type="button"
                      onClick={() => {
                        console.log("click");
                      }}
                      onMouseEnter={() => pinEvent(item.id)}
                      onMouseLeave={() => pinEvent("")}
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

              <div className="w-full lg:hidden overflow-hidden ">
                <Swiper
                  spaceBetween={8}
                  slidesPerView={"auto"}
                  pagination={{
                    // 페이지네이션 활성화
                    clickable: true, // 페이지네이션 버튼 클릭 가능하게 할지 말지
                  }}
                  speed={600}
                  className={"custom-map-swiper"}
                >
                  {swiperItems?.map((sl, index) => (
                    <SwiperSlide
                      key={index}
                      className="w-full h-full  pb-[28px]"
                    >
                      <ul className="box-border border-b border-themeWhite ">
                        {sl.map((item) => (
                          <li
                            key={item.id}
                            className="border-t border-themeWhite py-4 px-2"
                          >
                            <button
                              className="flex justify-between items-center w-full lg:p-[20px_12px] box-border hover:bg-themeWhite transition-all duration-300 hover:transition-all hover:duration-300"
                              type="button"
                            >
                              <p className="text-f14 text-themeBlack font-semibold">
                                {item.title}
                              </p>
                              <span className="flex gap-[6px] pl-5">
                                {item?.vehicle?.map((jt, i) => (
                                  <Image
                                    src={jt?.icon}
                                    alt={"icon"}
                                    width={16}
                                    height={16}
                                    key={i}
                                  />
                                ))}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[1240px] px-5">desc</div>

        <Modal
          title="Basic Modal"
          closable={{ "aria-label": "Custom Close Button" }}
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
          centered
          width={{
            xs: "90%",
            sm: "80%",
            md: "70%",
            lg: "60%",
            xl: "50%",
            xxl: "40%",
          }}
        >
          <p>modal</p>
        </Modal>
      </div>
    </div>
  );
}

"use client";

import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import React, { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button, Modal, Popover } from "antd";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "@/i18n/routing";
import SwiperCore from "swiper";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "./style.scss";

import bike from "@images/whatson/neighborhood/icon/ic_bike.svg";
import car from "@images/whatson/neighborhood/icon/ic_car.svg";
import walk from "@images/whatson/neighborhood/icon/ic_walk.svg";
import subway from "@images/whatson/neighborhood/icon/ic_subway.svg";
import question from "@images/whatson/neighborhood/icon/question.svg";
import icoClose from "@images/icon/ic_close.svg";

import map from "@images/whatson/neighborhood/map-bg.jpg";
import moMap from "@images/whatson/neighborhood/mo-map-bg.png";
import pin from "@images/whatson/neighborhood/icon/pin.svg";
import seoulPlant from "@images/whatson/neighborhood/seoulPlant.jpg";
import coexMagoc from "@images/whatson/neighborhood/coexMagoc.jpg";
import lgPark from "@images/whatson/neighborhood/lgPark.jpg";
import spaceK from "@images/whatson/neighborhood/spaceK.jpg";
import airport from "@images/whatson/neighborhood/airport.jpg";

import Image from "next/image";
import { usePathname } from "next/navigation";
import LineBanner from "@/app/components/common/LineBanner/page";
import { motion, AnimatePresence } from "framer-motion";
import useSWR from "swr";
import _axios from "@/app/lib/axios";
import BottomList from "@/app/components/common/BottomList/bottomList";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);

export default function Neighborhood() {
  SwiperCore.use([Pagination]);
  const dict = useTranslations();
  const pathname = usePathname(); // usePathname 직접 사용
  const currentLocale = useLocale(); /**/
  const [isMobile, setIsMobile] = useState(true);
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState("hover");
  const [basePath, setBasePath] = useState("");

  const [mapValue, setMapValue] = useState("");
  const [hoverVal, setHoverVal] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [detailView, setDetailView] = useState(false);

  const [currentData, setCurrentData] = useState(null);

  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=3`,
    fetcher,
  );

  useEffect(() => {
    if (pathname) {
      const segments = pathname.split("/").filter(Boolean);
      setBasePath(segments[0]);
    }
  }, [pathname]);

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
      ListImg: `@images/whatson/neighborhood/icon/${item?.value}/listImg.png`,
      vehicle: item?.vehicle?.map((jtem) => ({
        icon: iconImg[jtem?.name],
        time: jtem?.time,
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
    console.log("pinclick", value);
    if (mapValue === value && detailView) {
      setDetailView(false); // 동일 핀 클릭 시 닫기
      setHoverVal("");
      setMapValue("");
      return;
    }
    setHoverVal(value);
    setMapValue(value);
    setDetailView(true);
  };

  //img click event
  const handleImageClick = (val) => {
    setMapValue((prev) => prev === val && "");
  };

  // 호버 이벤트: 클릭된 상태 고려
  const mapHoverEvent = (val, isLeaving = false) => {
    console.log("hover", val);
    if (isLeaving && mapValue) {
      // 클릭된 상태면 hoverVal을 mapValue로 유지
      setHoverVal(mapValue);
    } else {
      // 호버 시 val 설정, 호버 해제 시 mapValue가 있으면 유지
      setHoverVal(val || mapValue);
    }
  };

  useEffect(() => {
    if (mapValue !== hoverVal) {
    }
  }, [mapValue, hoverVal]);

  //mapValue 변경 감지
  useEffect(() => {
    console.log("map value 감지", mapValue);
    if (mapValue) {
      const detailAllData = dict
        .raw(`whatsOnSubMain.neighborhood.detail`)
        .find((item) => item.id === mapValue);

      setCurrentData(
        detailAllData
          ? {
              title: detailAllData?.title,
              subTitle: detailAllData?.subTitle,
              imgCaption: detailAllData?.imgCaption,
              description: detailAllData?.description,
              link: detailAllData?.link,
              img: `/images/whatson/neighborhood/${mapValue}/img.png`,
            }
          : null,
      );
    }
  }, [mapValue]);

  //modal //todo 추후 작업 예정
  const showModal = (val) => {
    console.log(val);
    setMapValue(val);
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
                      console.log(detailView, item?.id);
                      mapHoverEvent(item?.id);
                      pinClickHandler(item.id);
                    }}
                    onMouseEnter={() => mapHoverEvent(item.id)}
                    onMouseLeave={() =>
                      mapHoverEvent(detailView ? item?.id : "")
                    }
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
                        showModal(item.id);
                      }}
                      onMouseEnter={() => mapHoverEvent(item.id)}
                      onMouseLeave={() => mapHoverEvent("")}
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
                            className="border-t border-themeWhite "
                          >
                            <button
                              className="flex justify-between items-center w-full py-4 px-2 lg:p-[20px_12px]  box-border hover:bg-themeWhite transition-all duration-300 hover:transition-all hover:duration-300"
                              type="button"
                              onClick={showModal}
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
        {/*list detail*/}
        <div
          className={`w-full max-w-[1240px] px-5 box-border lg:mt-[52px] mx-auto hidden lg:block `}
        >
          <AnimatePresence mode="wait">
            {!detailView && mapValue === "" && (
              <motion.div
                key="default-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={"/images/whatson/neighborhood/oneglove/listImg.png"}
                  alt="listimg"
                  width={1200}
                  height={500}
                />
                <div className="flex items-center mt-5">
                  <p className="text-f22 font-semibold">One Glove</p>
                </div>
                <p className="mt-1 text-f18 text-themeGrey">default</p>
              </motion.div>
            )}

            {/* 변경*/}
            {detailView && (
              <motion.div
                key={mapValue}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="map-detail open"
              >
                <Link
                  href={`${pathname}/seoulPlant`}
                  className={`map-detail ${detailView ? "open" : ""}`}
                >
                  <Image
                    src={"/images/whatson/neighborhood/seoulPlant/listImg.png"}
                    alt={"listimg"}
                    width={1200}
                    height={500}
                  />
                  <div className={`flex items-center mt-5 `}>
                    <p className="text-f22 font-semibold">
                      {
                        mapList.find(
                          (item) =>
                            item.id === mapValue ?? item.id === "seoulPlant",
                        )?.title
                      }
                    </p>
                    <ul className="flex gap-[16px] ml-5">
                      {mapList
                        .find(
                          (item) =>
                            item.id === mapValue || item.id === "seoulPlant",
                        )
                        .vehicle.map((j, i) => (
                          <li key={i} className="flex items-center gap-1">
                            <Image
                              src={j?.icon}
                              width={20}
                              height={20}
                              key={i}
                              alt={"icon"}
                            />
                            <span className="text-f16 text-themeblack font-medium">
                              {j.time}
                            </span>
                          </li>
                        ))}
                    </ul>
                  </div>
                  {/*todo 픽스나면 데이터 변경할 것 */}
                  <p className="mt-1 text-f18 text-themeGrey">
                    서울식물원은 식물원과 공원이 유기적으로 결합된 공원 속
                    식물원으로 지속가능한 녹색도시 서울의 미래상을 제시하고,
                    국내·외 기관과의 교환 및 증식을 통해 식물 8천종 이상 보유를
                    목표로 성장해 나아가고 있습니다. 서울식물원은 크게
                    4개(열린숲, 호수원, 습지원, 주제원)의 구역으로 나누어져
                    있으며 각각의 구역마다 고유의 특성을 갖춰 식 ...
                  </p>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <BottomList
          data={eventRandomList || []}
          title={dict(`bottomList.listData.listTitle`)}
          subtitle={dict(`bottomList.listData.listSubTitle`)}
        />

        <div className="mt-[60px] lg:mt-[120px]">
          <LineBanner data={neighborhoodData?.lineBanner} />
        </div>
        <Modal
          rootClassName="custom-modal"
          title={
            <div className="w-full mx-auto px-5 max-w-[1280px] box-border ">
              <h1 className="text-f28 font-bold text-center xl:text-f44">
                {currentData?.title}
              </h1>
              <p className="text-f18 text-themeBlack text-center font-bold lg:mt-2.5">
                {currentData?.subTitle}
              </p>
            </div>
          }
          closable={{ "aria-label": "Custom Close Button" }}
          closeIcon={
            <Image
              src={icoClose}
              width={40}
              height={40}
              alt="close"
              className="lg:w-10 lg:h-10"
            />
          }
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
          footer={null}
          width={{
            xs: "90%",
            sm: "80%",
            md: "70%",
            lg: "80%",
            xl: "1200px",
            xxl: "1200px",
          }}
        >
          <div>
            <div className="mt-10 lg:mt-[60px] ">
              <Image
                src={currentData?.img}
                alt={"img"}
                width={1080}
                height={678}
                className="w-full"
              />
              {currentData?.imgCaption && (
                <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-5 leading-[150%] opacity-80">
                  {currentData?.imgCaption}
                </p>
              )}
            </div>
            <p className="mt-[60px] lg:mt-[60px] lg:max-w-[900px] w-full mx-auto text-f20 font-normal text-themeblack whitespace-pre-line">
              {currentData?.description}
            </p>

            <a
              href={currentData?.link}
              target={"_blank"}
              className="button-basic bg-themeBlack hover:bg-themeBlack mt-8 lg:mt-10 mx-auto"
            >
              <span className="txt">
                {dict("whatsOnSubMain.neighborhood.detailLinkBtn")}
              </span>
            </a>
          </div>
        </Modal>
      </div>
    </div>
  );
}

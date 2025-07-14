"use client";

import React, {
  useEffect,
  useRef,
  useState
} from "react";
import Image from "next/image";
import insta from "@images/icon/ic-40-sns-instagram.svg";
import facebook from "@images/icon/ic-40-sns-facebook.svg";
import youtube from "@images/icon/ic-40-sns-youtube.svg";
import x from "@images/icon/ic-40-sns-x.svg";
import blog from "@images/icon/ic-40-sns-blog.svg";
import location from "@images/icon/icon_location.svg";
import MapPage from "@/app/components/mappage/page";
import { Modal } from "antd";

const snsIcon = {
  instagram: insta,
  facebook: facebook,
  youtube: youtube,
  x: x,
  blog: blog,
};

export default function BrandInfo({ data, detailData }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mapSettings, setMapSettings] = useState({
    initialFloor: null,
    targetLocation: null
  });

  // 주소를 파싱하여 지점명과 층 정보 추출
  const parseAddress = (address) => {
    if (!address) return { locationName: null, floorInfo: null };
    
    const parts = address.trim().split(' ');
    if (parts.length < 2) return { locationName: null, floorInfo: null };
    
    // detailData?.name이 있으면 우선 사용, 없으면 기존 방식 사용
    const locationName = detailData?.name ? detailData.name.trim() : parts[0];
    const floorInfo = parts[1];    // 두 번째 단어 (층 정보)
    
    return { locationName, floorInfo };
  };

  const showModal = () => {
    const { locationName, floorInfo } = parseAddress(data?.address);
    
    setMapSettings({
      initialFloor: floorInfo,
      targetLocation: locationName
    });
    
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  //console.log(data);
  return (
    <div className="mt-[40px] px-5 box-border text-center xl:mt-[100px]">
      {data?.call && (
        <a
          href={`tel:${data?.call}`}
          className="block w-fit mt-3 xl:mt-5 mx-auto"
          title={data?.call}
        >
          <span className="text-f14 xl:text-f16 text-themeGray66 ">
            {data?.call}
          </span>
        </a>
      )}
      {data?.address && (
        <address className="mt-1 text-f14 xl:text-f16 text-themeGray66 not-italic xl:mt-2  ">
          {data?.address}
          <Image
            src={location}
            alt={data?.address}
            width={16}
            height={16}
            className="relative mt-[-2px] w-[16px] xl:w-[16px] inline-block ml-2 align-middle cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              showModal();
            }}
          />
        </address>
      )}

      {data?.web && (
        <a
          href={data?.web}
          target="_blank"
          className="block w-fit mt-3 xl:mt-5 mx-auto"
        >
          <span className="text-f14 xl:text-f16 text-themeGray66 ">
            {data?.web}
          </span>
        </a>
      )}
      {data?.sns && (
        <div className="flex mt-[8px] xl:mt-4 justify-center items-center gap-5 xl:gap-5 ">
          {data?.sns?.map((item, index) =>
            item.link !== "null" ? (
              <a key={index} href={item?.link} target="_blank">
                <Image
                  src={snsIcon[item?.name]}
                  alt={item?.name}
                  width={40}
                  height={40}
                  className="w-[24px] xl:w-[40px]"
                />
              </a>
            ) : (
              ""
            ),
          )}
        </div>
      )}

      <Modal
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        width={{
          xs: "90%",
          sm: "90%",
          md: "90%",
          lg: "90%",
          xl: "90%",
          xxl: "90%",
        }}
        footer=""
      >
        <MapPage 
          key={`${mapSettings.initialFloor}-${mapSettings.targetLocation}-${Date.now()}`}
          initialFloor={mapSettings.initialFloor}
          targetLocation={mapSettings.targetLocation}
        />
      </Modal>
    </div>
  );
}

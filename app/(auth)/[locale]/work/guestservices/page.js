"use client";

import React, { useState, useContext, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import { parseJwt } from "@/app/lib/jwtUtils";
import { Input, InputNumber, Modal, Select, Radio, DatePicker, TimePicker } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/ko";
import locale from "antd/es/date-picker/locale/ko_KR";

import GuestserviceForm from "@/app/components/guestservice/GuestserviceForm";


import ReserveTap from "@/app/components/common/Tab/ReserveTap";
const { Option } = Select;
import icoClose from "@images/icon/ic_close.svg";

import "./style.scss";


export default function GuestServicePage({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const { locale } = params;
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);
  const userInfo = useAuthStore((state) => state.userInfo);
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalModify, setIsModalModify] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailModalContent, setDetailModalContent] = useState({});
  const [detailRoom, setDetailRoom] = useState({});
  const [user, setUser] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(1);
  const [scheduleList, setScheduleList] = useState([]);
  const [detailId, setDetailId] = useState(null);

  const tabData = [
    {
      id: 0,
      value: "resist",
      title: "방문자 사전 등록"
    },
    {
      id: 1,
      value: "detail",
      title: "방문자 사전 등록 조회"
    }
  ];

  const workData = {
    mainImg: {
      src: "/images/guestservices/bg_work.png",
      alt: dict("work.guestservices.title"),
      title: dict("work.guestservices.title"),
      subtitle: <>{dict("work.guestservices.subtitle")}</>,
    },
  };

  return (
    <div className="">
      <KeyVisualNoApi data={workData} />

      
      <div className="wrap">
        <div className="w-full pt-[60px] xl:pt-[150px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
          <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
            {dict("work.guestservices.visitor.listTitle")}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
            {dict("work.guestservices.visitor.listSubTitle")}
          </p>
        </div>
        <div className="max-w-[1200px] mx-[20px] lg:mx-auto min-h-[50vh]">
          <ReserveTap tabData={tabData}></ReserveTap>
            
          <div className="overflow-hidden pt-[36px] xl:pt-[60px] xl:pl-[60px] flex flex-col gap-[16px] xl:gap-[32px]">
            <div className="flex flex-col justify-center gap-[20px]">
              <GuestserviceForm
                dict={dict}
              />
              {/* <div className="font-bold text-f14 xl:text-f24 leading-[150%] text-[#3C3A34]">
                입주사 정보
              </div>
              <div className="mt-[4px] text-f14 xl:text-f16 leading-[150%] text-themeGray82 whitespace-pre-line">
                
              </div> */}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
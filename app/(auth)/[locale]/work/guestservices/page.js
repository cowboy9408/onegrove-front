"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useAuthStore } from "@/app/store/auth";
import { parseJwt } from "@/app/lib/jwtUtils";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import {
  Input,
  InputNumber,
  Modal,
  Select,
  Radio,
  DatePicker,
  TimePicker,
} from "antd";
import dayjs from "dayjs";
import "dayjs/locale/ko";
import locale from "antd/es/date-picker/locale/ko_KR";

import GuestserviceForm from "@/app/components/guestservice/GuestserviceForm";
import GuestserviceView from "@/app/components/guestservice/GuestserviceView";
import ReserveTap from "@/app/components/common/Tab/ReserveTap";
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);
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
  const [user, setUser] = useState(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "resist"; // 기본값 설정

  const tabData = [
    {
      id: 0,
      value: "resist",
      title: dict("work.guestservices.visitor.preRegistration"),
    },
    {
      id: 1,
      value: "detail",
      title: dict("work.guestservices.visitor.preRegistrationInquiry"),
    },
  ];

  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      const claims = parseJwt(accessToken);
      if (claims) {
        setUser(claims);
        // 로그인 후 한 번만 스크롤 실행
        const hasScrolled = sessionStorage.getItem('authPageScrolled');
        if (!hasScrolled) {
          setTimeout(() => {
            const currentScrollY = window.scrollY;
            const targetScrollY = currentScrollY + window.innerHeight;
            window.scrollTo({
              top: targetScrollY,
              behavior: 'smooth'
            });
            sessionStorage.setItem('authPageScrolled', 'true');
          }, 500); // 데이터 로딩 후 스크롤 실행
        }
      }
    }
  }, [hasHydrated, accessToken]);

  const workData = {
    mainImg: {
      src: "/images/guestservices/bg_work.png",
      alt: dict("work.guestservices.title"),
      title: dict("work.guestservices.title"),
      subtitle: <>{dict("work.guestservices.subtitle")}</>,
    },
  };

  //공통 하단 배너
  const { data: banner = {} } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0104?lang=${currentLocale}` : null,
    fetcherOnly,
  );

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

        <div className="max-w-[1240px] px-5 box-border mx-auto min-h-[50vh]">
          <ReserveTap tabData={tabData} />

          <div className="overflow-hidden pt-10 lg:pt-[60px] lg:px-[60px] flex flex-col gap-[16px] lg:gap-[32px]">
            <div className="flex flex-col justify-center gap-[20px]">
              {tab === "resist" && <GuestserviceForm dict={dict} />}
              {tab === "detail" && <GuestserviceView dict={dict} />}
            </div>
          </div>
        </div>
        <div className="mt-[80px] lg:mt-[150px]">
          <LineBanner data={banner} />
        </div>
      </div>
    </div>
  );
}

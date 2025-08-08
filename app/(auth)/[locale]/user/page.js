"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useAuthStore } from "@/app/store/auth";
import { parseJwt } from "@/app/lib/jwtUtils";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import {
  Input,
  Modal,
  Select,
  Radio,
  DatePicker,
  TimePicker,
} from "antd";
import dayjs from "dayjs";
import "dayjs/locale/ko";
import locale from "antd/es/date-picker/locale/ko_KR";
import UserForm from "@/app/components/user/UserForm";
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);
const { Option } = Select;
import icoClose from "@images/icon/ic_close.svg";
import eyeOff from "@images/icon/ico-visibility_off.svg";
import eyeOn from "@images/icon/ico-visibility_on.svg";
import "./style.scss";

export default function UserPage({ params }) {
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
  const [isPassCheck, setIsPassCheck] = useState(false);
  const [checkPass, setCheckPass] = useState(null); 
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      const claims = parseJwt(accessToken);
      if (claims) {
        setUser(claims);
        setTimeout(() => {
          
        }, 500); // 데이터 로딩 후 스크롤 실행
      }
    }
  }, [hasHydrated, accessToken]);

  const handleChangePassword = (e) => {
    const value = e.target.value;
    // 영문 대소문자, 숫자, 특수기호만 허용 (8-16자)
    const filteredValue = value.replace(/[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, "");
    if (filteredValue.length <= 16) {
      setCheckPass(filteredValue);
    }
  };

  const workData = {
    mainImg: {
      src: "/images/guestservices/bg_work.png",
      alt: dict("work.guestservices.title"),
      title: dict("work.guestservices.title"),
      subtitle: <>{dict("work.guestservices.subtitle")}</>,
    },
  };

  const isFormValid = checkPass?.length >= 4;

  const resetForm = () => {
    setCheckPass('');
  };

  const submitForm = async () => {
    if (!isFormValid) return;

    setIsSubmitting(true);
    try {
      // API 요청 시 대시가 포함된 형식으로 전송
      const submitData = {
        password: checkPass,
      };

      const res = await _axios.post("/api/v1/user/profile/check-password", submitData);
      if (res.status === 200) {
        alert(res.data.message);

        // 모든 입력값 초기화
        resetForm();
        setIsSubmitting(false);
        setIsPassCheck(true);
        // onClose();
      }
    } catch (error) {
      const msg = error?.response?.data?.message;
      if (error?.response?.status === 400) {
        if (msg === "예약할 수 없습니다.")
          alert("예약할 수 없는 날짜와 시간 입니다. 다시 확인해주세요.");
        else if (msg === "이미 등록된 예약이 있습니다.")
          alert("해당 날짜와 시간에는 이미 등록된 예약이 있습니다.");
      } else if ([401, 403].includes(error?.response?.status)) {
        alert(msg);
        logout();
      } else if (error?.response?.status === 500) {
        alert("필수 항목을 모두 입력 후 회원가입을 눌러주세요.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  //공통 하단 배너
  const { data: banner = {} } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0104?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  return (
    <div className="detail-wrap">
      <div className="wrap">
        <div className="w-full mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
        </div>

        <div className="max-w-[1240px] px-5 box-border mx-auto min-h-[50vh]">

          <div className="overflow-hidden lg:px-[60px] flex flex-col gap-[16px] lg:gap-[32px]">
            <div className="flex flex-col justify-center gap-[20px]">

              {isPassCheck ? (
                <UserForm dict={dict}/>
              ) : (
                <div className="overflow-hidden pt-10 lg:pt-[60px]">
                  <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
                    {'개인정보 보호를 위해 비밀번호 확인이 필요합니다.'}
                  </h3>
                  <dl className="flex flex-col gap-2 max-w-[386px] mx-auto mt-[60px]">
                    <dt className="text-f14 lg:text-f16 font-medium">
                      {dict("join.userInfo.password")}
                    </dt>
                    <dd className="font-0">
                      <div className="w-full flex gap-[10px] items-center">
                        <Input.Password
                          rootClassName="border-themeWhite max-h-[34px] h-full lg:h-[41px] lg:max-h-[41px] "
                          placeholder={dict("join.userInfo.passwordPlaceholder")}
                          className="flex-1 p-2 lg:p-2.5 text-f12 lg:text-f14 rounded border border-themeWhite box-border text-themeBlack "
                          iconRender={(visible) => (
                            <Image src={visible ? eyeOff : eyeOn} alt="ico" />
                          )}
                          value={checkPass || ""}
                          onChange={handleChangePassword}
                          maxLength={16}
                        />
                      </div>
                    </dd>
                  </dl>

                  <div className="mt-8 lg:mt-[60px] flex justify-center gap-2">
                    <button
                      className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold
                        ${isFormValid && !isSubmitting ? "bg-themeBlack text-white" : "bg-themeWhite text-themeGrey cursor-not-allowed"}`}
                      onClick={submitForm}
                      disabled={!isFormValid || isSubmitting}
                    >
                      {dict("join.userInfo.applyButton")}
                    </button>

                    <button
                      className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold bg-themeBlack text-white`}
                      onClick={resetForm}
                    >
                      {dict("join.userInfo.cancelButton")}
                    </button>
                  </div>
                </div>
              )}
              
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

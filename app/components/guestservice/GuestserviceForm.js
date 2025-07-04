"use client";
import React, { useState, useEffect } from "react";
import { Input, DatePicker, Select, Checkbox } from "antd";
import { Link } from "@/i18n/routing";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import { parseJwt } from "@/app/lib/jwtUtils";
import { useTranslations, useLocale } from "next-intl";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import ModalPrivacy from "@/app/components/util/ModalPrivacy";
import ModalTerms from "@/app/components/util/ModalTerms";
import dayjs from "dayjs";
import calendar from "@images/icon/icon-20-calendar.svg";
import calendarMo from "@images/icon/icon-18-calendar.svg";
import selectArrow from "@images/icon/icon-20-select-arrow.svg";
import selectArrowMo from "@images/icon/icon-18-select-arrow.svg";

import "./style.scss";
import Image from "next/image";

dayjs.extend(isSameOrBefore);
const { Option } = Select;
const { TextArea } = Input;

export default function GuestserviceForm({ onClose, userInfo, dict }) {
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);
  const today = dayjs();
  const router = useRouter();
  const currentLocale = useLocale();
  const [user, setUser] = useState(null);
  const [buildingList, setBuildingList] = useState(null);
  const [officeList, setOfficeList] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    companyId: null,
    visitDate: null,
    visitTime: null,
    visitBuilding: null,
    visitPurpose: null,
    name: null,
    visitNumber: null,
    email: null,
    tel: null,
    agreedPrivacyPolicy: "N",
    agreedTerms: "N",
  });

  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);

  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      const claims = parseJwt(accessToken);
      if (claims) {
        setUser(claims);
      }
    }
  }, [hasHydrated, accessToken]);

  const logout = () => {
    try {
      useAuthStore.getState().removeAccessToken();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const mutateBuildingList = async () => {
    const res = await _axios.get(`/api/v1/visit/building-list`);
    if (res.data.success) {
      setBuildingList(res.data?.data);
    } else {
      setBuildingList(null);
    }
  };

  const mutateOfficeList = async (officeCode) => {
    try {
      const res = await _axios.get(
        `/api/v1/visit/office-info?lang=${currentLocale}&officeCode=${officeCode}`,
      );
      if (res.data.success) {
        setOfficeList(res.data?.data);
      } else {
        setOfficeList(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // useEffect(() => {
  //   console.log(formData)
  // }, [formData]);

  const showModal = (val) => {
    console.log(val);
    if (val === "terms") {
      console.log(1);
      setTermsModalOpen(true);
    } else if (val === "privacy") {
      setPrivacyModalOpen(true);
    }
  };

  const handleOk = () => {
    setTermsModalOpen(false);
    setPrivacyModalOpen(false);
  };

  const handleCancel = () => {
    setTermsModalOpen(false);
    setPrivacyModalOpen(false);
  };

  useEffect(() => {
    if (termsModalOpen) {
      console.log(2);
    } else {
      console.log(3);
    }

    console.log("click", termsModalOpen);
  }, [termsModalOpen]);

  useEffect(() => {
    mutateBuildingList();
  }, []);

  const saveSchedule = async () => {
    setIsSubmitting(true); // 버튼 비활성화 및 로딩 표시

    try {
      const res = await _axios.post("/api/v1/visit/insert", formData);
      if (res.status === 200) {
        alert(res.data.message);
        // form 초기화
        setFormData({
          companyId: null,
          visitDate: null,
          visitTime: null,
          visitBuilding: null,
          visitPurpose: null,
          name: null,
          visitNumber: null,
          email: null,
          tel: null,
          agreedPrivacyPolicy: "N",
          agreedTerms: "N",
        });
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
        alert("필수 항목을 모두 입력 후 예약하기를 눌러주세요.");
      }
    } finally {
      setIsSubmitting(false); // 등록 후 버튼 복원
    }
  };

  const getTimeOptions = () => {
    const now = dayjs();
    const selectedDate = dayjs(formData.visitDate);
    return Array.from({ length: 19 }, (_, i) => {
      const hour = 9 + Math.floor(i / 2);
      const minute = i % 2 === 0 ? "00" : "30";
      const timeString = `${hour.toString().padStart(2, "0")}:${minute}`;
      const fullDateTime = dayjs(
        `${selectedDate.format("YYYY-MM-DD")} ${timeString}`,
        "YYYY-MM-DD HH:mm",
      );

      // 오늘이고 현재 시간보다 이전이면 제외
      if (selectedDate.isSame(dayjs(), "day") && fullDateTime.isBefore(now)) {
        return null;
      }
      return timeString;
    }).filter(Boolean);
  };

  const isFormValid =
    formData.visitDate &&
    formData.visitTime &&
    formData.visitBuilding &&
    formData.companyId &&
    formData.visitPurpose &&
    formData.name &&
    formData.visitNumber &&
    formData.email &&
    formData.tel &&
    formData.agreedPrivacyPolicy === "Y" &&
    formData.agreedTerms === "Y";

  return (
    <div className="guestmodal px-auto">
      <h4 className="text-f18 lg:text-f24 font-bold mb-4 lg:mb-5">
        입주사 정보
      </h4>
      <ul className="flex flex-col gap-3 lg:gap-5 items-start">
        <li className="w-full flex gap-3 lg:gap-5 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">방문 날짜</dt>
            <dd className="flex gap-3 lg:gap-5 items-center">
              <div className="w-full">
                <DatePicker
                  locale={dayjs.locale()}
                  placeholder={"날짜를 선택해 주세요"}
                  value={
                    formData?.visitDate ? dayjs(formData?.visitDate) : null
                  }
                  onChange={(date, dateString) =>
                    setFormData({ ...formData, visitDate: dateString })
                  }
                  disabledDate={(current) => {
                    const today = dayjs().startOf("day");
                    const isBeforeToday = current && current.isBefore(today); // 오늘 이전 날짜만 비활성화
                    const isWeekend =
                      current && (current.day() === 0 || current.day() === 6);
                    return isBeforeToday || isWeekend;
                  }}
                  suffixIcon={
                    <div>
                      <Image
                        src={calendar}
                        width={20}
                        height={20}
                        className="lg:block hidden"
                        alt={"icon"}
                      />
                      <Image
                        src={calendarMo}
                        width={18}
                        height={18}
                        className="block lg:hidden"
                        alt={"icon"}
                      />
                    </div>
                  }
                  className="w-full lg:h-[41px] h-[34px]"
                />
              </div>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">방문 시간</dt>
            <dd>
              <div className="w-full flex gap-[10px] items-center">
                <Select
                  placeholder="방문 시간을 선택해 주세요."
                  value={
                    formData?.visitTime
                      ? dayjs(formData?.visitTime, "HH:mm:ss").format("HH:mm")
                      : undefined
                  }
                  onChange={(val) => {
                    setFormData((prev) => ({
                      ...prev,
                      visitTime: `${val}:00`,
                    }));
                  }}
                  className="w-full "
                  open={getTimeOptions().length > 0 ? undefined : false} // 드롭다운 강제 닫기
                  disabled={getTimeOptions().length === 0}
                  suffixIcon={
                    <div>
                      <Image
                        src={selectArrow}
                        width={20}
                        height={20}
                        className="lg:block hidden"
                        alt={"icon"}
                      />
                      <Image
                        src={selectArrowMo}
                        width={18}
                        height={18}
                        className="block lg:hidden"
                        alt={"icon"}
                      />
                    </div>
                  }
                >
                  {getTimeOptions().map((formatted) => (
                    <Option
                      key={formatted}
                      value={formatted}
                      className="inputoption"
                    >
                      {formatted}
                    </Option>
                  ))}
                </Select>
              </div>
            </dd>
          </dl>
        </li>

        <li className="w-full flex gap-4 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">방문 동</dt>
            <dd>
              <div className="w-full flex gap-[10px] items-center">
                <Select
                  value={formData?.visitBuilding}
                  onChange={(value) => {
                    setFormData({
                      ...formData,
                      visitBuilding: value,
                      companyId: null,
                    });
                    mutateOfficeList(value);
                  }}
                  className="w-full "
                  placeholder={"방문 동을 선택해 주세요."}
                  suffixIcon={
                    <div>
                      <Image
                        src={selectArrow}
                        width={20}
                        height={20}
                        className="lg:block hidden"
                        alt={"icon"}
                      />
                      <Image
                        src={selectArrowMo}
                        width={18}
                        height={18}
                        className="block lg:hidden"
                        alt={"icon"}
                      />
                    </div>
                  }
                >
                  {buildingList?.map((office) => (
                    <Option
                      key={office.code}
                      value={office.code}
                      className="inputoption"
                    >
                      {office.value}
                    </Option>
                  ))}
                </Select>
              </div>
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">방문 입주사</dt>
            <dd className="font-0">
              <div className="w-full flex gap-[10px] items-center">
                <Select
                  value={formData?.companyId}
                  onChange={(value) =>
                    setFormData({ ...formData, companyId: value })
                  }
                  className="w-full "
                  placeholder={
                    formData?.visitBuilding
                      ? "방문 입주사를 선택해 주세요."
                      : "방문 동을 먼저 선택해 주세요."
                  }
                  open={officeList?.length > 0 ? undefined : false}
                  disabled={!officeList || officeList.length === 0}
                  suffixIcon={
                    <div>
                      <Image
                        src={selectArrow}
                        width={20}
                        height={20}
                        className="lg:block hidden"
                        alt={"icon"}
                      />
                      <Image
                        src={selectArrowMo}
                        width={18}
                        height={18}
                        className="block lg:hidden"
                        alt={"icon"}
                      />
                    </div>
                  }
                >
                  {officeList?.map((company) => (
                    <Option
                      key={company.companyId}
                      value={company.companyId}
                      className="inputoption"
                    >
                      {company.companyName}
                    </Option>
                  ))}
                </Select>
              </div>
            </dd>
          </dl>
        </li>

        <li className="w-full flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2">
            <dt className="text-f14 lg:text-f16 font-medium">방문 목적</dt>
            <dd className="">
              <TextArea
                placeholder={"방문 목적을 입력해 주세요."}
                value={formData?.visitPurpose}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    visitPurpose: e.target.value,
                  })
                }
                className="p-2.5 rounded border w-full min-h-[88px] lg:min-h-[83px] overflow-y-auto resize-none text-f12 lg:text-f14"
              />
            </dd>
          </dl>
        </li>
      </ul>

      <h4 className="text-f18 lg:text-f24 font-bold mt-9 mb-4 lg:mt-10 lg:mb-5">
        방문자 정보
      </h4>
      <ul className="flex flex-col gap-3 lg:gap-5 items-start">
        <li className="w-full flex gap-3 lg:gap-5  flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">방문자명</dt>
            <dd className="">
              <Input
                placeholder={"방문자명을 입력해 주세요."}
                value={formData?.name || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                maxLength={20}
                className="p-2.5 rounded border w-full text-f14 box-border lg:h-[41px] h-[34px]"
              />
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">방문 인원</dt>
            <dd className="text-0">
              <Input
                placeholder={"방문 인원을 입력해 주세요."}
                value={Number(formData?.visitNumber) || ""}
                maxLength={2}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    visitNumber: e.target.value.replace(/\D/g, ""),
                  })
                }
                className="p-2.5 rounded border w-full text-f14 box-border lg:h-[41px] h-[34px] "
              />
            </dd>
          </dl>
        </li>

        <li className="w-full flex gap-3 lg:gap-5 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">방문자 이메일</dt>
            <dd className="text-f14">
              <Input
                placeholder={"방문자 이메일을 입력해 주세요."}
                value={formData?.email || ""}
                maxLength={50}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="p-2.5 rounded border w-full  lg:h-[41px] h-[34px]"
              />
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">방문자 연락처</dt>
            <dd className="text-f14">
              <Input
                placeholder={"ex) 01012345678 형식으로 입력해 주세요."}
                value={formData?.tel || ""}
                maxLength={14}
                onChange={(e) => {
                  const onlyNumbers = e.target.value.replace(/[^0-9]/g, ""); // 숫자만 추출
                  setFormData({
                    ...formData,
                    tel: onlyNumbers, // 숫자만 반영
                  });
                }}
                className="p-2.5 rounded border w-full lg:h-[41px] h-[34px]"
              />
              <p className="mt-2 text-f12 text-f12 text-themeBlack">
                * 예약 등록 시 입력하신 전화번호로 문자 알림이 발송되므로 정확한
                작성이 필요합니다.
              </p>
            </dd>
          </dl>
        </li>
      </ul>

      <div className="mt-10 mt-8 bg-[#E6E2E14D] lg:p-6 p-5">
        <h4 className="text-f16 font-semibold">
          방문자 사전 등록을 위한 필수 동의사항
        </h4>
        <div className="flex flex-wrap mt-4 lg:mt-3 gap-3 justify-between ">
          <div className="flex-auto max-w-full w-full lg:max-w-[calc(50%-6px)]">
            <Checkbox
              className="w-full custom-checkbox "
              checked={formData?.agreedPrivacyPolicy === "Y"}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  agreedPrivacyPolicy: e.target.checked ? "Y" : "N",
                });
              }}
            >
              <button
                rel="noopener noreferrer"
                className="underline"
                onClick={(e) => {
                  e.stopPropagation();
                  showModal("privacy");
                }} // 체크박스 클릭 방지
              >
                개인정보 처리방침
              </button>
              에 동의합니다.
            </Checkbox>
          </div>
          <div className="flex-auto max-w-full w-full lg:max-w-[calc(50%-6px)]">
            <Checkbox
              className="w-full custom-checkbox flex-auto lg:max-w-fit"
              checked={formData?.agreedTerms === "Y"}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  agreedTerms: e.target.checked ? "Y" : "N",
                });
              }}
            >
              <button
                rel="noopener noreferrer"
                className="underline"
                onClick={(e) => showModal("terms")} // 체크박스 클릭 방지
              >
                이용약관
              </button>
              에 동의합니다.
            </Checkbox>
          </div>
        </div>
      </div>

      <div className="mt-8 lg:mt-[60px] text-center">
        <button
          className={`px-3 py-2 lg:px-4 lg:py-2  rounded text-f12 lg:text-f14 ${isFormValid && !isSubmitting ? "bg-black text-white" : "bg-themeWhite text-themeGrey cursor-not-allowed"}`}
          onClick={saveSchedule}
          disabled={!isFormValid || isSubmitting}
        >
          {isSubmitting ? "등록 중" : "방문예약 등록"}
        </button>
      </div>
      <ModalPrivacy
        open={privacyModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      />
      <ModalTerms
        open={termsModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      />
    </div>
  );
}

"use client";
import React, { useState, useEffect } from "react";
import { Input, DatePicker, Select, Checkbox, Modal } from "antd";
import { Link } from "@/i18n/routing";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import { parseJwt } from "@/app/lib/jwtUtils";
import { useTranslations, useLocale } from "next-intl";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import ModalPrivacy from "@/app/components/util/ModalPrivacy";
import ModalTerms from "@/app/components/util/ModalTerms";
import Loading from "@/app/components/common/loading";
import Operating4 from "@/app/components/guestservice/Operating4";
import dayjs from "dayjs";
import calendar from "@images/icon/icon-20-calendar.svg";
import calendarMo from "@images/icon/icon-18-calendar.svg";
import selectArrow from "@images/icon/icon-20-select-arrow.svg";
import selectArrowMo from "@images/icon/icon-18-select-arrow.svg";
import icoNotice from "@images/icon/ic_notice.svg";
import icoClose from "@images/icon/ic_close.svg";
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
    tel: "010-",
    agreedPrivacyPolicy: "N",
    agreedTerms: "N",
  });

  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [isComposing, setIsComposing] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;
    if (isComposing) {
      // 조합 중에는 그대로 입력
      setFormData({ ...formData, name: value });
    } else {
      // 조합이 끝난 후에만 필터 적용
      setFormData({
        ...formData,
        name: value.replace(/[^가-힣a-zA-Z0-9\s]/g, ""),
      });
    }
  };

  const emailRegex = /[^가-힣a-zA-Z0-9@._\-]/g;

  const handleChangeEmail = (e) => {
    const value = e.target.value;
    if (isComposing) {
      // 조합 중엔 가공 없이 저장
      setFormData({ ...formData, email: value });
    } else {
      // 조합이 끝난 후 정제
      setFormData({
        ...formData,
        email: value.replace(emailRegex, "").replace(/\s/g, ""),
      });
    }
  };

  const handleCompositionEnd = (e) => {
    setIsComposing(false);
    const value = e.target.value;
    setFormData({
      ...formData,
      email: value.replace(emailRegex, "").replace(/\s/g, ""),
    });
  };

  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      const claims = parseJwt(accessToken);
      if (claims) {
        setUser(claims);
      }
    }
  }, [hasHydrated, accessToken]);

  // 인증 토큰이 준비된 후 빌딩 목록 호출
  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      mutateBuildingList();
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
    try {
      const res = await _axios.get(`/api/v1/visit/building-list`);
      if (res.data.success) {
        setBuildingList(res.data?.data);
      } else {
        setBuildingList(null);
      }
    } catch (error) {
      console.error("빌딩 목록 조회 실패:", error);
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
    if (val === "terms") {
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

  // 전화번호 형식 변환 함수 (010 고정 + 8자리)
  const formatPhoneNumber = (phoneNumber) => {
    if (!phoneNumber || phoneNumber === "010-") return "010-";
    
    // 010- 제거 후 숫자만 추출
    const withoutPrefix = phoneNumber.replace("010-", "");
    const cleaned = withoutPrefix.replace(/\D/g, "");
    
    if (cleaned.length === 8) {
      return `010-${cleaned.replace(/(\d{4})(\d{4})/, "$1-$2")}`;
    } else if (cleaned.length > 0) {
      // 8자리 미만일 때는 입력된 숫자만 표시
      return `010-${cleaned}`;
    }
    return "010-";
  };

  // 전화번호에서 숫자만 추출하는 함수
  const extractNumbers = (phoneNumber) => {
    return phoneNumber.replace(/\D/g, "");
  };

  // 전화번호 형식 validation 함수 (010 고정 + 8자리)
  const isValidPhoneNumber = (phoneNumber) => {
    if (!phoneNumber || phoneNumber === "010-") return false;
    
    // 010- 제거 후 숫자만 추출
    const withoutPrefix = phoneNumber.replace("010-", "");
    const cleaned = withoutPrefix.replace(/\D/g, "");
    // 8자리인지 확인 (010은 고정이므로)
    return cleaned.length === 8;
  };

  // 이메일 형식 validation 함수
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const submitForm = async () => {
    if (!isFormValid) return;

    setIsSubmitting(true);
    try {
      // API 요청 시 010-XXXX-XXXX 형식으로 전송
      const submitData = {
        ...formData,
        tel: formData.tel,
      };

      const res = await _axios.post("/api/v1/visit/insert", submitData);
      if (res.status === 200) {
        alert(res.data.message);

        // 모든 입력값 초기화
        setFormData({
          companyId: null,
          visitDate: null,
          visitTime: null,
          visitBuilding: null,
          visitPurpose: null,
          name: null,
          visitNumber: null,
          email: null,
          tel: "010-",
          agreedPrivacyPolicy: "N",
          agreedTerms: "N",
        });

        // 연관된 상태도 초기화
        setOfficeList(null);

        onClose();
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
      setIsSubmitting(false);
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

  // 이메일 형식 validation을 포함한 폼 유효성 검사
  const isFormValid =
    formData?.visitDate &&
    formData?.visitTime &&
    formData?.name &&
    formData?.tel &&
    formData?.tel !== "010-" &&
    isValidPhoneNumber(formData?.tel) &&
    formData?.email &&
    isValidEmail(formData?.email) &&
    formData?.companyId &&
    formData?.visitBuilding &&
    formData?.visitPurpose &&
    formData?.agreedPrivacyPolicy === "Y" &&
    formData?.agreedTerms === "Y";

  return (
    <div className="relative guestmodal px-auto">
      <h4 className="text-f18 lg:text-f24 font-bold mb-4 lg:mb-5">
        {dict("work.guestservices.visitor.tenantInfo")}
      </h4>

      <div
        className="absolute flex top-[0] right-0 cursor-pointer gap-[4px] items-center text-[#666] font-medium text-f12 lg:text-f14 !mt-0"
        onClick={() => setNoticeModalOpen(true)}
      >
        {dict("work.guestservices.rules")}
        <Image
          src={icoNotice}
          width={18}
          height={18}
          alt="notice"
          className="lg:w-[18px] lg:h-[18px] w-[14px] h-[14px]"
        />
      </div>
      <ul className="flex flex-col gap-3 lg:gap-5 items-start">
        <li className="w-full flex gap-3 lg:gap-5 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitDate")}
            </dt>
            <dd className="flex gap-3 lg:gap-5 items-center">
              <div className="w-full">
                <DatePicker
                  locale={dayjs.locale()}
                  placeholder={dict(
                    "work.guestservices.visitor.visitDatePlaceholder",
                  )}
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
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitTime")}
            </dt>
            <dd>
              <div className="w-full flex gap-[10px] items-center">
                <Select
                  placeholder={dict(
                    "work.guestservices.visitor.visitTimePlaceholder",
                  )}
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
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitBuilding")}
            </dt>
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
                  placeholder={dict(
                    "work.guestservices.visitor.visitBuildingPlaceholder",
                  )}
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
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitTenant")}
            </dt>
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
                      ? dict(
                          "work.guestservices.visitor.visitTenantPlaceholder",
                        )
                      : dict(
                          "work.guestservices.visitor.visitTenantSelectFirst",
                        )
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
                    <React.Fragment key={company.companyId}>
                      {company.companyName && (
                        <Option
                          value={company.companyId}
                          className="inputoption"
                        >
                          {company.companyName}
                        </Option>
                      )}
                    </React.Fragment>
                  ))}
                </Select>
              </div>
            </dd>
          </dl>
        </li>

        <li className="w-full flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitPurpose")}
            </dt>
            <dd className="">
              <TextArea
                placeholder={dict(
                  "work.guestservices.visitor.visitPurposePlaceholder",
                )}
                value={formData?.visitPurpose}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    visitPurpose: e.target.value,
                  })
                }
                className="custom-textarea p-2.5 rounded border w-full"
              />
            </dd>
          </dl>
        </li>
      </ul>

      <h4 className="text-f18 lg:text-f24 font-bold mt-9 mb-4 lg:mt-10 lg:mb-5">
        {dict("work.guestservices.visitor.visitorInfo")}
      </h4>
      <ul className="flex flex-col gap-3 lg:gap-5 items-start">
        <li className="w-full flex gap-3 lg:gap-5  flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitorName")}
            </dt>
            <dd className="">
              <Input
                placeholder={dict(
                  "work.guestservices.visitor.visitorNamePlaceholder",
                )}
                value={formData?.name || ""}
                onChange={handleChange}
                onCompositionStart={() => setIsComposing(true)}
                onCompositionEnd={(e) => {
                  setIsComposing(false);
                  // 조합 끝난 값도 정제
                  setFormData({
                    ...formData,
                    name: e.target.value.replace(/[^가-힣a-zA-Z0-9\s]/g, ""),
                  });
                }}
                maxLength={20}
                className="p-2.5 rounded border w-full text-f14 box-border lg:h-[41px] h-[34px]"
              />
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitorCount")}
            </dt>
            <dd className="text-0">
              <Input
                placeholder={dict(
                  "work.guestservices.visitor.visitorCountPlaceholder",
                )}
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
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitorEmail")}
            </dt>
            <dd className="text-f14">
              <Input
                placeholder={dict(
                  "work.guestservices.visitor.visitorEmailPlaceholder",
                )}
                value={formData?.email || ""}
                maxLength={50}
                onChange={handleChangeEmail}
                onCompositionStart={() => setIsComposing(true)}
                onCompositionEnd={handleCompositionEnd}
                className={`p-2.5 rounded border w-full ${
                  formData?.email && !isValidEmail(formData?.email)
                    ? "border-red-500"
                    : ""
                }`}
              />
              {formData?.email && !isValidEmail(formData?.email) && (
                <p className="text-red-500 text-xs mt-1">
                  {dict("work.guestservices.visitor.emailError")}
                </p>
              )}
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.visitor.visitorPhone")}
            </dt>
            <dd className="">
              <Input
                placeholder={dict(
                  "work.guestservices.visitor.visitorPhonePlaceholder",
                )}
                value={formData?.tel || "010-"}
                maxLength={13}
                onChange={(e) => {
                  const value = e.target.value;
                  
                  // 010-으로 시작하지 않으면 010- 추가
                  if (!value.startsWith("010-")) {
                    setFormData({
                      ...formData,
                      tel: "010-",
                    });
                    return;
                  }
                  
                  // 010- 이후 부분만 숫자 허용
                  const afterPrefix = value.substring(4);
                  const onlyNumbers = afterPrefix.replace(/\D/g, "");
                  
                  // 8자리까지만 입력 가능
                  const limitedNumbers = onlyNumbers.slice(0, 8);
                  
                  // 포맷팅된 번호 생성
                  let formattedNumber = "010-";
                  if (limitedNumbers.length === 0) {
                    // 숫자가 없으면 010-만 유지
                    formattedNumber = "010-";
                  } else if (limitedNumbers.length >= 4) {
                    formattedNumber += `${limitedNumbers.substring(0, 4)}-${limitedNumbers.substring(4)}`;
                  } else {
                    formattedNumber += limitedNumbers;
                  }
                  
                  setFormData({
                    ...formData,
                    tel: formattedNumber,
                  });
                }}
                onKeyDown={(e) => {
                  // 백스페이스 키 처리
                  if (e.key === 'Backspace') {
                    const currentValue = e.target.value;
                    const cursorPosition = e.target.selectionStart;
                    
                    // 커서가 대시 바로 앞에 있을 때 대시를 건너뛰도록 처리
                    if (cursorPosition === 9 && currentValue.charAt(8) === '-') {
                      e.preventDefault();
                      const newValue = currentValue.substring(0, 8) + currentValue.substring(9);
                      setFormData({
                        ...formData,
                        tel: newValue,
                      });
                      // 커서 위치 조정
                      setTimeout(() => {
                        e.target.setSelectionRange(8, 8);
                      }, 0);
                    }
                  }
                }}
                className={`p-2.5 rounded border w-full ${
                  formData?.tel && !isValidPhoneNumber(formData?.tel)
                    ? "border-red-500"
                    : ""
                }`}
              />
              {formData?.tel && !isValidPhoneNumber(formData?.tel) && (
                <p className="text-red-500 text-xs mt-1">
                  {dict("work.guestservices.visitor.phoneError")}
                </p>
              )}
              <p className="text-[0.9rem] mt-1 text-themeBlack">
                * {dict("work.guestservices.visitor.visitorPhoneNotice")}
              </p>
            </dd>
          </dl>
        </li>
      </ul>

      <div className="lg:mt-10 mt-8 bg-[#E6E2E14D] lg:p-6 p-5">
        <h4 className="text-f16 font-semibold">
          {dict("work.guestservices.visitor.consentTitle")}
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
                className=""
                onClick={(e) => {
                  e.stopPropagation();
                  showModal("privacy");
                }}
              >
                <span
                  className={`${currentLocale === "ko" ? "underline" : ""}`}
                >
                  {dict("work.guestservices.visitor.privacyConsent")}
                </span>
                <span
                  className={`${currentLocale === "ko" ? "" : "underline ml-[4px]"}`}
                >
                  {dict("work.guestservices.visitor.privacyConsent2")}
                </span>
              </button>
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
                className=""
                onClick={(e) => {
                  e.stopPropagation();
                  showModal("terms");
                }}
              >
                <span
                  className={`${currentLocale === "ko" ? "underline" : ""}`}
                >
                  {dict("work.guestservices.visitor.termsConsent")}
                </span>
                <span
                  className={`${currentLocale === "ko" ? "" : "underline ml-[4px]"}`}
                >
                  {dict("work.guestservices.visitor.termsConsent2")}
                </span>
              </button>
            </Checkbox>
          </div>
        </div>
      </div>

      <div className="mt-8 lg:mt-[60px] text-center">
        <button
          className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold
            ${isFormValid && !isSubmitting ? "bg-themeBlack text-white" : "bg-themeWhite text-themeGrey cursor-not-allowed"}`}
          onClick={submitForm}
          disabled={!isFormValid || isSubmitting}
        >
          {dict("work.guestservices.visitor.registerButton")}
        </button>
      </div>
      <Loading visible={isSubmitting} />
      <Modal
        closable={{ "aria-label": "" }}
        open={noticeModalOpen}
        centered
        title={
          <h2 className="mb-[24px] lg:mb-[40px] text-f24 font-bold text-themeBlack mt-[20px] ml-[-4px] lg:ml-[16px]">
            {dict("work.guestservices.rules")}
          </h2>
        }
        footer={null}
        closeIcon={
          <Image
            src={icoClose}
            width={40}
            height={40}
            alt="close"
            onClick={() => setNoticeModalOpen(false)}
          />
        }
        width={800}
      >
        <Operating4 />
      </Modal>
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

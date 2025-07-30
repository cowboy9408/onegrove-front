"use client";
import React, { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import { useTranslations, useLocale } from "next-intl";
import { Input, DatePicker, Select, Checkbox } from "antd";
import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import Loading from "@/app/components/common/loading";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import SwiperCore from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
dayjs.extend(isSameOrBefore);
const { Option } = Select;
const { TextArea } = Input;
import "./style.scss";
import Image from "next/image";
import calendar from "@images/icon/icon-20-calendar.svg";
import calendarMo from "@images/icon/icon-18-calendar.svg";

export default function GuestserviceView({ onClose, userInfo, dict }) {
  SwiperCore.use([Navigation, Pagination]);
  const today = dayjs();
  const currentLocale = useLocale();
  const nextMonthEnd = today.add(1, "month").endOf("month");
  const [officeList, setOfficeList] = useState(null);
  const [isDataChecked, setIsDataChecked] = useState(false);
  const [dataChecked, setDataChecked] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    visitDate: null,
    name: null,
    tel: "010-",
  });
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

  const logout = () => {
    try {
      useAuthStore.getState().removeAccessToken();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const mutateOfficeList = async () => {
    const res = await _axios.get(
      `/api/v1/visit/office-info?lang=${currentLocale}`,
    );
    if (res.data.success) {
      setOfficeList(res.data.data);
    } else {
      setOfficeList(null);
    }
  };

  useEffect(() => {
    console.log(dataChecked);
  }, [dataChecked]);

  useEffect(() => {
    mutateOfficeList();
  }, []);

  // 전화번호 형식 변환 함수 (숫자 -> 대시 포함 형식)
  const formatPhoneNumber = (phoneNumber) => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    if (cleaned.length === 11) {
      return cleaned.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    } else if (cleaned.length === 10) {
      return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    }
    return phoneNumber;
  };

  // 전화번호에서 숫자만 추출하는 함수
  const extractNumbers = (phoneNumber) => {
    return phoneNumber.replace(/\D/g, '');
  };

  // 전화번호 형식 validation 함수
  const isValidPhoneNumber = (phoneNumber) => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    // 최소 10자리, 0으로 시작하는지 확인
    return cleaned.length >= 10 && cleaned.startsWith('0');
  };

  const checkSchedule = async (value) => {
    try {
      setIsSubmitting(true);
      // API 요청 시 숫자만 전송
      const res = await _axios.get(
        `/api/v1/visit/check?visitDate=${formData?.visitDate}&name=${formData?.name}&tel=${extractNumbers(formData?.tel)}`,
        formData,
      );
      if (res.status === 200) {
        if (res.data.data) {
          if (!value) {
            alert(res.data.message);
          }
          setDataChecked(res.data.data);
          setIsDataChecked(true);
        }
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

  const cancelSchedule = async (id) => {
    try {
      const res = await _axios.post("/api/v1/visit/cancel", {
        id: id,
      });
      if (res.status === 200) {
        alert(res.data.message);
        checkSchedule("reload");
      }
    } catch (error) {
      const msg = error?.response?.data?.message;
      if (error?.response?.status === 400) {
        if (msg === "예약할 수 없습니다.")
          alert("예약할 수 없는 날짜와 시간 입니다. 다시 확인해주세요.");
        else if (msg === "이미 등록된 예약이 있습니다.")
          alert("회의실의 해당 날짜와 시간에는 이미 등록된 예약이 있습니다.");
      } else if ([401, 403].includes(error?.response?.status)) {
        alert(msg);
        logout();
      } else if (error?.response?.status === 500) {
        alert("필수 항목을 모두 입력 후 예약하기를 눌러주세요.");
      }
    }
  };

  const isFormValid = formData?.visitDate && 
                     formData?.name && 
                     formData?.tel && 
                     isValidPhoneNumber(formData?.tel);

  const resetForm = () => {
    setFormData({
      visitDate: null,
      name: null,
      tel: "010-",
    });
    setIsDataChecked(false);
    setActiveSlideIndex(0);
  };

  // 현재 활성화된 슬라이드의 데이터
  const activeData = dataChecked?.[activeSlideIndex];

  return (
    <div className="guestmodal px-auto overflow-hidden">
      {isDataChecked ? (
        <>
          <div>
            <h4 className="text-f18 lg:text-f24 font-bold mb-4 lg:mb-5">
              {dict("work.guestservices.visitor.visitDetails")}
            </h4>

            {dataChecked?.length > 0 ? (
              <div>
                {/* 여러 개의 결과가 있을 때 swiper 사용 */}
                {dataChecked.length > 1 ? (
                  <>
                    <Swiper
                      slidesPerView={1}
                      spaceBetween={20}
                      navigation={false}
                      pagination={false}
                      onSlideChange={(swiper) => setActiveSlideIndex(swiper.activeIndex)}
                      className="visit-result-swiper"
                    >
                      {dataChecked.map((datalist, index) => (
                        <SwiperSlide key={datalist.id}>
                          {/*pc*/}
                          <table className="w-full lg:table hidden custom-table">
                            <tbody>
                              <tr>
                                <th>{dict("work.guestservices.visitor.visitDate")}</th>
                                <td>{datalist?.visitDate}</td>
                                <th>{dict("work.guestservices.visitor.visitTime")}</th>
                                <td>{datalist?.visitTime}</td>
                              </tr>
                              <tr>
                                <th>{dict("work.guestservices.visitor.visitTenant")}</th>
                                <td>{datalist?.companyName}</td>
                                <th>{dict("work.guestservices.visitor.visitBuilding")}</th>
                                <td>{datalist?.visitBuilding}</td>
                              </tr>
                              <tr>
                                <th>{dict("work.guestservices.visitor.visitPurpose")}</th>
                                <td colSpan={3}>{datalist?.visitPurpose}</td>
                              </tr>
                            </tbody>
                          </table>
                          {/*mo*/}
                          <table className="w-full table lg:hidden custom-table">
                            <tbody>
                              <tr>
                                <th>{dict("work.guestservices.visitor.visitDate")}</th>
                                <td>{datalist?.visitDate}</td>
                              </tr>
                              <tr>
                                <th>{dict("work.guestservices.visitor.visitTime")}</th>
                                <td>{datalist?.visitTime}</td>
                              </tr>
                              <tr>
                                <th>{dict("work.guestservices.visitor.visitTenant")}</th>
                                <td>{datalist?.companyName}</td>
                              </tr>
                              <tr>
                                <th>{dict("work.guestservices.visitor.visitBuilding")}</th>
                                <td>{datalist?.visitBuilding}</td>
                              </tr>
                              <tr>
                                <th>{dict("work.guestservices.visitor.visitPurpose")}</th>
                                <td colSpan={3}>{datalist?.visitPurpose}</td>
                              </tr>
                            </tbody>
                          </table>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                    
                    {/* 커스텀 페이징 컨트롤 */}
                    <div className="flex items-center justify-center mt-4 gap-4">
                      <button
                        onClick={() => {
                          const swiper = document.querySelector('.visit-result-swiper').swiper;
                          swiper.slidePrev();
                        }}
                        disabled={activeSlideIndex === 0}
                        className={`text-lg font-bold transition-opacity ${
                          activeSlideIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:opacity-70'
                        }`}
                      >
                        &#8249;
                      </button>
                      
                      <span className="text-sm text-gray-500 min-w-[50px] text-center">
                        {activeSlideIndex + 1} / {dataChecked.length}
                      </span>
                      
                      <button
                        onClick={() => {
                          const swiper = document.querySelector('.visit-result-swiper').swiper;
                          swiper.slideNext();
                        }}
                        disabled={activeSlideIndex === dataChecked.length - 1}
                        className={`text-lg font-bold transition-opacity ${
                          activeSlideIndex === dataChecked.length - 1 ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:opacity-70'
                        }`}
                      >
                        &#8250;
                      </button>
                    </div>
                  </>
                ) : (
                  /* 단일 결과일 때는 기존 방식 */
                  <div>
                    {/*pc*/}
                    <table className="w-full lg:table hidden custom-table">
                      <tbody>
                        <tr>
                          <th>{dict("work.guestservices.visitor.visitDate")}</th>
                          <td>{dataChecked[0]?.visitDate}</td>
                          <th>{dict("work.guestservices.visitor.visitTime")}</th>
                          <td>{dataChecked[0]?.visitTime}</td>
                        </tr>
                        <tr>
                          <th>{dict("work.guestservices.visitor.visitTenant")}</th>
                          <td>{dataChecked[0]?.companyName}</td>
                          <th>{dict("work.guestservices.visitor.visitBuilding")}</th>
                          <td>{dataChecked[0]?.visitBuilding}</td>
                        </tr>
                        <tr>
                          <th>{dict("work.guestservices.visitor.visitPurpose")}</th>
                          <td colSpan={3}>{dataChecked[0]?.visitPurpose}</td>
                        </tr>
                      </tbody>
                    </table>
                    {/*mo*/}
                    <table className="w-full table lg:hidden custom-table">
                      <tbody>
                        <tr>
                          <th>{dict("work.guestservices.visitor.visitDate")}</th>
                          <td>{dataChecked[0]?.visitDate}</td>
                        </tr>
                        <tr>
                          <th>{dict("work.guestservices.visitor.visitTime")}</th>
                          <td>{dataChecked[0]?.visitTime}</td>
                        </tr>
                        <tr>
                          <th>{dict("work.guestservices.visitor.visitTenant")}</th>
                          <td>{dataChecked[0]?.companyName}</td>
                        </tr>
                        <tr>
                          <th>{dict("work.guestservices.visitor.visitBuilding")}</th>
                          <td>{dataChecked[0]?.visitBuilding}</td>
                        </tr>
                        <tr>
                          <th>{dict("work.guestservices.visitor.visitPurpose")}</th>
                          <td colSpan={3}>{dataChecked[0]?.visitPurpose}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="flex items-center justify-center mt-4 gap-4">원그로브 방문 시, 신분증을 꼭 지참해주세요.</div>

                {/* 하단 버튼들 - 현재 활성화된 슬라이드의 데이터와 연계 */}
                <div className="mt-[60px] text-center gap-5 mb-[120px]">
                  <button
                    className="bg-[#3C3A34] text-white px-4 py-2 rounded mr-2"
                    onClick={resetForm}
                  >
                    {dict("work.guestservices.visitor.confirmButton")}
                  </button>
                  <button
                    className="bg-themeLGrey text-themeBlack px-4 py-2 rounded"
                    onClick={() => cancelSchedule(activeData?.id)}
                  >
                    {dict("work.guestservices.visitor.cancelButton")}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center text-f16 h-[400px]">
                  {dict("work.guestservices.visitor.noDataMessage")}
                </div>

                <div className="mt-[60px] text-center gap-5">
                  <button
                    className="bg-[#3C3A34] text-white px-4 py-2 rounded mr-2"
                    onClick={resetForm}
                  >
                    {dict("work.guestservices.visitor.confirmButton")}
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <h4 className="text-f18 lg:text-f24 font-bold mb-4 lg:mb-5">
            {dict("work.guestservices.visitor.checkTitle")}
          </h4>
          <ul className="flex flex-col gap-5 items-start">
            <li className="w-full flex gap-3 lg:gap-5 flex-wrap lg:flex-nowrap">
              <dl className="flex flex-col gap-2 w-full">
                <dt className="text-f14 lg:text-f16 font-medium">{dict("work.guestservices.visitor.visitDate")}</dt>
                <dd className="flex gap-5 items-center">
                  <div className="w-full">
                    <DatePicker
                      locale={dayjs.locale()}
                      placeholder={dict("work.guestservices.visitor.visitDatePlaceholder")}
                      value={
                        formData?.visitDate ? dayjs(formData?.visitDate) : null
                      }
                      onChange={(date, dateString) =>
                        setFormData({ ...formData, visitDate: dateString })
                      }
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
                <dt className="text-f14 lg:text-f16 font-medium">{dict("work.guestservices.visitor.visitorName")}</dt>
                <dd className="">
                  <Input
                    placeholder={dict("work.guestservices.visitor.visitorNamePlaceholder")}
                    value={formData?.name || ""}
                    onChange={handleChange}
                    onCompositionEnd={(e) => {
                      setIsComposing(false);
                      setFormData({
                        ...formData,
                        name: e.target.value.replace(/[^가-힣a-zA-Z0-9\s]/g, ""),
                      })
                    }}
                    onCompositionStart={() => setIsComposing(true)}
                    maxLength={20}
                    className="p-2.5 rounded border w-full"
                  />
                </dd>
              </dl>

              <dl className="flex flex-col gap-2 w-full">
                <dt className="text-f14 lg:text-f16 font-medium">
                  {dict("work.guestservices.visitor.visitorPhone")}
                </dt>
                <dd className="">
                  <Input
                    placeholder={dict("work.guestservices.visitor.visitorPhonePlaceholder")}
                    value={formData?.tel ? formatPhoneNumber(formData.tel) : "010-"}
                    maxLength={13}
                    onChange={(e) => {
                      const inputValue = e.target.value;
                      // "010-"으로 시작하지 않으면 "010-"을 강제로 추가
                      let processedValue = inputValue;
                      if (!processedValue.startsWith("010-")) {
                        processedValue = "010-" + processedValue.replace(/^010-?/, "");
                      }
                      
                      const onlyNumbers = processedValue.replace(/\D/g, "");
                      setFormData({
                        ...formData,
                        tel: onlyNumbers,
                      });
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
                </dd>
              </dl>
            </li>
          </ul>

          <div className="mt-8 lg:mt-[60px] text-center">
            <button
              className={`workbutton px-3 py-2 lg:px-4 lg:py-2.5 rounded text-f12 lg:text-f14 font-semibold ${isFormValid && !isSubmitting ? "bg-black text-white" : "bg-themeWhite text-themeGrey cursor-not-allowed"}`}
              onClick={checkSchedule}
              disabled={!isFormValid}
            >
              {dict("work.guestservices.visitor.checkButton")}
            </button>
          </div>
        </>
      )}
      <Loading visible={isSubmitting} />
    </div>
  );
}

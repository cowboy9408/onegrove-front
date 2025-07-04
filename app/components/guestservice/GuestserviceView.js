"use client";
import React, { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import { useTranslations, useLocale } from "next-intl";
import { Input, DatePicker, Select, Checkbox } from "antd";
import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
dayjs.extend(isSameOrBefore);
const { Option } = Select;
const { TextArea } = Input;
import "./style.scss";
import Image from "next/image";
import calendar from "@images/icon/icon-20-calendar.svg";
import calendarMo from "@images/icon/icon-18-calendar.svg";

export default function GuestserviceView({ onClose, userInfo, dict }) {
  const today = dayjs();
  const currentLocale = useLocale();
  const nextMonthEnd = today.add(1, "month").endOf("month");
  const [officeList, setOfficeList] = useState(null);
  const [isDataChecked, setIsDataChecked] = useState(false);
  const [dataChecked, setDataChecked] = useState(null);
  const [formData, setFormData] = useState({
    visitDate: null,
    name: null,
    tel: null,
  });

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

  const checkSchedule = async (value) => {
    try {
      const res = await _axios.get(
        `/api/v1/visit/check?visitDate=${formData?.visitDate}&name=${formData?.name}&tel=${formData?.tel}`,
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

  const isFormValid = formData?.visitDate && formData?.name && formData?.tel;

  return (
    <div className="guestmodal px-auto">
      {isDataChecked ? (
        <>
          <div>
            <h4 className="text-f24 font-bold mb-[20px]">방문 등록 내용</h4>

            {dataChecked?.length > 0 ? (
              <div>
                {dataChecked?.map((datalist, index) => (
                  <div key={datalist.id}>
                    <table className="w-full">
                      <tbody>
                        <tr>
                          <th className="border border-themeGrayCC py-[12px] px-[16px] text-f16 font-medium bg-[#E6E2E180] w-[15%]">
                            방문 날짜
                          </th>
                          <td className="border border-themeGrayCC py-[12px] px-[16px] text-f16 text-[#666] w-[35%]">
                            {datalist?.visitDate}
                          </td>
                          <th className="border border-themeGrayCC py-[12px] px-[16px] text-f16 font-medium bg-[#E6E2E180] w-[15%]">
                            방문 시간
                          </th>
                          <td className="border border-themeGrayCC py-[12px] px-[16px] text-f16 text-[#666] w-[35%]">
                            {datalist?.visitTime}
                          </td>
                        </tr>
                        <tr>
                          <th className="border border-themeGrayCC py-[12px] px-[16px] text-f16 font-medium bg-[#E6E2E180] w-[15%]">
                            방문 입주사
                          </th>
                          <td className="border border-themeGrayCC py-[12px] px-[16px] text-f16 text-[#666] w-[35%]">
                            {datalist?.companyName}
                          </td>
                          <th className="border border-themeGrayCC py-[12px] px-[16px] text-f16 font-medium bg-[#E6E2E180] w-[15%]">
                            방문 동
                          </th>
                          <td className="border border-themeGrayCC py-[12px] px-[16px] text-f16 text-[#666] w-[35%]">
                            {datalist?.visitBuilding}
                          </td>
                        </tr>
                        <tr>
                          <th className="border border-themeGrayCC py-[12px] px-[16px] text-f16 font-medium bg-[#E6E2E180] w-[15%]">
                            방문 목적
                          </th>
                          <td
                            className="border border-themeGrayCC py-[12px] px-[16px] text-f16 text-[#666] w-[35%]"
                            colSpan={3}
                          >
                            {datalist?.visitPurpose}
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <div className="mt-[60px] text-center gap-5 mb-[120px]">
                      <button
                        className="bg-[#3C3A34] text-white px-4 py-2 rounded mr-2"
                        onClick={() => {
                          setFormData({
                            visitDate: null,
                            name: null,
                            tel: null,
                          });
                          setIsDataChecked(null);
                        }}
                      >
                        확인
                      </button>
                      <button
                        className="bg-[#D2CDC7] text-themeBlack px-4 py-2 rounded"
                        onClick={() => cancelSchedule(datalist?.id)}
                      >
                        예약 취소
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center text-f16 h-[400px]">
                  등록된 방문 내용이 없습니다.
                </div>

                <div className="mt-[60px] text-center gap-5">
                  <button
                    className="bg-[#3C3A34] text-white px-4 py-2 rounded mr-2"
                    onClick={() => {
                      setFormData({
                        visitDate: null,
                        name: null,
                        tel: null,
                      });
                      setIsDataChecked(null);
                    }}
                  >
                    확인
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <h4 className="text-f18 lg:text-f24 font-bold mb-4 lg:mb-5">
            방문자 정보
          </h4>
          <ul className="flex flex-col gap-5 items-start">
            <li className="w-full flex gap-3 lg:gap-5 flex-wrap lg:flex-nowrap">
              <dl className="flex flex-col gap-2 w-full">
                <dt className="text-f14 lg:text-f16 font-medium">방문 날짜</dt>
                <dd className="flex gap-5 items-center">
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
                    className="p-2.5 rounded border w-full"
                  />
                </dd>
              </dl>

              <dl className="flex flex-col gap-2 w-full">
                <dt className="text-f14 lg:text-f16 font-medium">
                  방문자 연락처
                </dt>
                <dd className="">
                  <Input
                    placeholder={"ex) 01012345678 형식으로 입력해 주세요."}
                    value={formData?.tel || ""}
                    maxLength={14}
                    onChange={(e) => {
                      const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
                      setFormData({
                        ...formData,
                        tel: onlyNumbers,
                      });
                    }}
                    className="p-2.5 rounded border w-full"
                  />
                </dd>
              </dl>
            </li>
          </ul>

          <div className="mt-8 lg:mt-[60px] text-center">
            <button
              className={`px-3 py-2 lg:px-4 lg:py-2  rounded text-f12 lg:text-f14 ${isFormValid && !isSubmitting ? "bg-black text-white" : "bg-themeWhite text-themeGrey cursor-not-allowed"}`}
              onClick={checkSchedule}
              disabled={!isFormValid}
            >
              방문예약 확인
            </button>
          </div>
        </>
      )}
    </div>
  );
}

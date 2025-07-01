"use client";
import React, { useState, useEffect } from "react";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import { useTranslations, useLocale } from "next-intl";
import { Input, DatePicker, Select, Radio } from "antd";
import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
dayjs.extend(isSameOrBefore);

const { Option } = Select;
import "./style.scss";

export default function ReservationForm({
  isModify,
  formData,
  setFormData,
  onClose,
  userInfo,
  dict,
  selectedRoom,
  meetingRoom,
}) {
  const today = dayjs();
  const nextMonthEnd = today.add(1, "month").endOf("month");
  const [usertime, setUsertime] = useState(null);
  const [disabledTimes, setDisabledTimes] = useState([]);
  const currentLocale = useLocale();

  const logout = () => {
    try {
      useAuthStore.getState().removeAccessToken();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const mutateUsertime = async () => {
    if (formData?.roomId) {
      const res = await _axios.get(`/api/v1/meeting/room-info?roomId=${formData?.roomId}`);
      if (res.data.success && res.data.data?.remainingTime > 0) {
        setUsertime(res.data.data?.remainingTime);
      } else {
        setUsertime(null);
        setFormData({
          ...formData,
          paymentType: "paid"
        })
      }
    }
  };

  const mutateTimeList = async () => {
    if (formData?.roomId && formData?.resveDate) {
      const res = await _axios.get(`/api/v1/meeting?roomId=${formData.roomId}&isVip=N&lang=${currentLocale}`);
      if (res.data.success && res.data.data?.length) {
        const reserved = res.data.data
          .filter(item => item.resveDate === formData.resveDate)
          .map(item => ({
            id: item.id,
            start: dayjs(item.resveStartTime, "HH:mm"),
            end: dayjs(item.resveEndTime, "HH:mm"),
          }));
        setDisabledTimes(reserved);
      }
    }
  };

  const isTimeDisabled = (start, end = null) => {
    return disabledTimes.some(({ start: ds, end: de, id }) => {
      if (formData?.id && formData?.id === id) return false;
      const dePlus1Hour = dayjs(de, "HH:mm").add(1, "hour");
      const dsMinus2Hour = dayjs(ds, "HH:mm").subtract(2, "hour");
      const dsMinus1Hour = dayjs(ds, "HH:mm").subtract(1, "hour");
      if (end) {
        // 종료 시간은 다음 예약 시작 - 1시간보다 늦으면 안됨
        return (
          start.isBefore(dePlus1Hour) && end.isAfter(dsMinus1Hour)
        );
      } else {
        // 시작 시간은 기존 예약 시작 - 2시간보다 이후면 안됨
        return (
          start.isAfter(dsMinus2Hour) && start.isBefore(dePlus1Hour)
        );
      }
    });
  };

  useEffect(() => {
    if (formData?.roomId) mutateUsertime();
    if (formData?.roomId && formData?.resveDate) mutateTimeList();
  }, [formData]);

  const saveSchedule = async () => {
    try {
      const res = await _axios.post("/api/v1/meeting/insert", formData);
      if (res.status === 200) {
        alert(res.data.message);
        onClose();
      }
    } catch (error) {
      const msg = error?.response?.data?.message;
      if (error?.response?.status === 400) {
        if (msg === "예약할 수 없습니다.") alert("예약할 수 없는 날짜와 시간 입니다. 다시 확인해주세요.");
        else if (msg === "이미 등록된 예약이 있습니다.") alert("회의실의 해당 날짜와 시간에는 이미 등록된 예약이 있습니다.");
      } else if ([401, 403].includes(error?.response?.status)) {
        alert(msg);
        logout();
      } else if (error?.response?.status === 500) {
        alert("필수 항목을 모두 입력 후 예약하기를 눌러주세요.");
      }
    }
  };

  const updateSchedule = async () => {
    const payload = {
      id: formData?.id,
      userId: formData?.userId,
      roomId: formData?.roomId,
      companyId: userInfo?.companyId,
      paymentType: formData?.paymentType,
      resveDate: formData?.resveDate,
      resveStartTime: formData?.resveStartTime,
      resveEndTime: formData?.resveEndTime,
      content: formData?.content,
      numberVisitors: formData?.numberVisitors,
      realUser: fromData?.realUser,
      note: formData?.note,
    };

    try {
      const res = await _axios.post("/api/v1/meeting/update", payload);
      if (res.status === 200) {
        alert(res.data.message);
        onClose();
      }
    } catch (error) {
      const msg = error?.response?.data?.message;
      if (error?.response?.status === 400) {
        if (msg === "예약할 수 없습니다.") alert("예약할 수 없는 날짜와 시간 입니다. 다시 확인해주세요.");
        else if (msg === "이미 등록된 예약이 있습니다.") alert("회의실의 해당 날짜와 시간에는 이미 등록된 예약이 있습니다.");
      } else if ([401, 403].includes(error?.response?.status)) {
        alert(msg);
        logout();
      } else if (error?.response?.status === 500) {
        alert("필수 항목을 모두 입력 후 예약하기를 눌러주세요.");
      }
    }
  };

  return (
    <div className="guestmodal px-[16px] pb-[20px]">
      <ul className="flex flex-col gap-[20px] items-start">
        <li className="w-full">
          <dl className="flex flex-col gap-[18px]">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.type")}</dt>
            <dd className="text-f14 pb-[10px]">
              <Radio.Group
                defaultValue={formData.paymentType === "free" ? 1 : 2}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    paymentType: e.target.value === 1 ? "free" : "paid",
                  })
                }
                options={[
                  {
                    value: 1,
                    label:
                      dict("work.guestservices.meetingroom.type1") + (usertime
                        ? ` (${dict("work.guestservices.meetingroom.type1_time1")} : ${usertime}${dict("work.guestservices.meetingroom.type1_time2")})`
                        : ` (${dict("work.guestservices.meetingroom.type1_time1")} : 0${dict("work.guestservices.meetingroom.type1_time2")})`),
                    disabled: !usertime
                  },
                  { value: 2, label: dict("work.guestservices.meetingroom.type2") },
                ]}
                className="grid grid-cols-2 w-full"
              />
            </dd>
          </dl>
        </li>

        <li className="w-full">
          <dl className="flex flex-col gap-[18px]">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.title")}</dt>
            <dd className="text-f14">
              <Input
                placeholder={dict("work.guestservices.meetingroom.titlePlaceholder")}
                value={formData?.content}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    content: e.target.value,
                  })
                }
                className="p-2.5 rounded border w-full"
              />
            </dd>
          </dl>
        </li>

        <li className="w-full flex gap-4">
          <dl className="flex flex-col gap-[18px] w-full">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.date")}</dt>
            <dd className="flex gap-[20px] items-center">
              <div className="w-full">
                <DatePicker
                  locale={dayjs.locale()}
                  value={formData.resveDate ? dayjs(formData.resveDate) : null}
                  onChange={(date, dateString) =>
                    setFormData({ ...formData, resveDate: dateString })
                  }
                  disabledDate={(current) =>
                    current <= today.endOf("day") || current > nextMonthEnd
                  }
                  className="w-full"
                />
              </div>
              <div className="w-full flex gap-[10px] items-center">
                {/* 시작 시간 선택 */}
                <Select
                  placeholder="시작 시간 선택"
                  value={
                    formData.resveStartTime
                      ? dayjs(formData.resveStartTime, "HH:mm:ss").format("HH:mm")
                      : undefined
                  }
                  onChange={(val) => {
                    setFormData((prev) => ({
                      ...prev,
                      resveStartTime: `${val}:00`,
                      resveEndTime: null, // 시작 시간 변경 시 종료 시간 초기화
                    }));
                  }}
                  className="w-full inputselect"
                >
                  {Array.from({ length: 9 }, (_, i) => {
                    const hour = 9 + i;
                    const formatted = `${hour.toString().padStart(2, "0")}:00`;
                    const time = dayjs(formatted, "HH:mm");
                    const isDisabled = isTimeDisabled(time); // ← 새 로직 반영됨

                    return (
                      <Select.Option
                        key={formatted}
                        value={formatted}
                        className="inputoption"
                        disabled={isDisabled}
                      >
                        {formatted}
                      </Select.Option>
                    );
                  })}
                </Select>
                ~
                {/* 종료 시간 선택 */}
                <Select
                  placeholder="종료 시간 선택"
                  value={formData.resveEndTime ? dayjs(formData.resveEndTime, "HH:mm:ss").format("HH:mm") : undefined}
                  onChange={(val) => {
                    setFormData((prev) => ({
                      ...prev,
                      resveEndTime: `${val}:00`,
                    }));
                  }}
                  className="w-full inputselect"
                  disabled={!formData.resveStartTime}
                >
                  {(() => {
                    if (!formData.resveStartTime) return null;

                    const start = dayjs(formData.resveStartTime, "HH:mm:ss");
                    const options = [];
                    for (let i = 1; i <= 9; i++) {
                      const next = start.add(i, "hour");
                      if (next.hour() > 18) break;
                      if (isTimeDisabled(start, next)) continue;

                      options.push(
                        <Select.Option key={next.format("HH:mm")} value={next.format("HH:mm")} className="inputoption" disabled={false}>
                          {next.format("HH:mm")}
                        </Select.Option>
                      );
                    }
                    return options;
                  })()}
                </Select>
              </div>
            </dd>
          </dl>
        </li>

        <li className="w-full flex gap-[20px]">
          <dl className="flex flex-col gap-[18px] w-full">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.meeting")}</dt>
            <dd className="text-f14">
              <Select
                value={formData.roomId}
                onChange={(value) =>
                  setFormData({ ...formData, roomId: value })
                }
                className="w-full inputselect"
              >
                {meetingRoom?.map((room) => (
                  <Option key={room.id} value={room.id} className="inputoption">
                    {room.location} {room.roomName}
                  </Option>
                ))}
              </Select>
            </dd>
          </dl>

          <dl className="flex flex-col gap-[18px] w-full">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.member")}</dt>
            <dd className="text-f14">
              <Input
                placeholder={dict("work.guestservices.meetingroom.memberPlaceholder")}
                value={Number(formData?.numberVisitors) || ""}
                maxLength={2}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    numberVisitors: e.target.value.replace(/\D/g, ""),
                  })
                }
                className="p-2.5 rounded border w-full"
              />
            </dd>
          </dl>
        </li>

        <li className="w-full">
          <dl className="flex flex-col gap-[18px]">
            <dt className="text-f16 font-medium">사용자</dt>
            <dd className="text-f14">
              <Input
                value={formData?.realUser || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    realUser: e.target.value,
                  })
                }
                maxLength={20}
                placeholder={dict("work.guestservices.meetingroom.userPlaceholder")}
                className="p-2.5 rounded border w-full"
              />
            </dd>
          </dl>
        </li>

        <li className="w-full">
          <dl className="flex flex-col gap-[18px]">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.note")}</dt>
            <dd className="text-f14">
              <Input
                value={formData?.note || ""}
                placeholder={dict("work.guestservices.meetingroom.notePlaceholder")}
                onChange={(e) =>
                  setFormData({ ...formData, note: e.target.value })
                }
                className="p-2.5 rounded border w-full"
              />
            </dd>
          </dl>
        </li>
      </ul>

      <div className="mt-6 text-center text-[#CC0000]">
        {formData.paymentType === "paid"
          ? "유료 예약 이용 3일 전부터 예약 수정 또는 취소가 불가능합니다."
          : "무료 예약 이용 당일에는 예약 수정 또는 취소가 불가능합니다."}
      </div>

      <div className="mt-6 text-center">
        {isModify ? (
          <button className="bg-black text-white px-4 py-2 rounded" onClick={updateSchedule}>
            수정하기
          </button>
        ) : (
          <button className="bg-black text-white px-4 py-2 rounded" onClick={saveSchedule}>
            {dict("work.guestservices.meetingroom.confirm")}
          </button>
        )}
      </div>
    </div>
  );
}
"use client";

import React from "react";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import { Input, DatePicker, Select, Radio } from "antd";
import dayjs from "dayjs";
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

  const handleStartTimeChange = (time) => {
    const start = dayjs(time);
    const end = start.add(1, "hour");
    setFormData({
      ...formData,
      resveStartTime: start.format("HH:mm:ss"),
      resveEndTime: end.format("HH:mm:ss"),
    });
  };

  const saveSchedule = async () => {
    console.log("예약 저장:", formData);
    try {
      const res = await _axios.post("/api/v1/meeting/insert", formData, {});
      console.log(res, res.status);

      if (res.status === 200) {
        alert(res.data.message);
        setIsModalOpen(false);
        onClose();
      }
    } catch (error) {
      if (error?.response?.status === 400) {
        if(error.response.data.message === "예약할 수 없습니다.") {
          alert("예약할 수 없는 날짜와 시간 입니다. 다시 확인해주세요.");
        } else if(error.response.data.message === "이미 등록된 예약이 있습니다.") {
          alert("회의실의 해당 날짜와 시간에는 이미 등록된 예약이 있습니다.");
        }
      } else if (error?.response?.status === 403 || error?.response?.status === 401) {
        alert(error.response.data.message);
        logout();
      } else {
        if(error?.response?.status === 500){
          alert("필수 항목을 모두 입력 후 예약하기를 눌러주세요.");
        }
      }
    }
  };

  const updateSchedule = async () => {
    console.log("예약 수정:", formData);

    const payload = {
        id: formData?.id, // 회의실 예약 id
        userId: formData?.userId, // 예약자 id값
        roomId: formData?.roomId,
        companyId: userInfo?.companyId,
        paymentType: formData?.paymentType,
        resveDate: formData?.resveDate,
        resveStartTime: formData?.resveStartTime,
        resveEndTime: formData?.resveEndTime,
        content: formData?.content,
        numberVisitors: formData?.numberVisitors,
        note: formData?.note
    }

    try {
      const res = await _axios.post("/api/v1/meeting/update", payload, {});
      console.log(res, res.status);

      if (res.status === 200) {
        alert(res.data.message);
        setIsModalOpen(false);
        onClose();
      }
    } catch (error) {
      if (error?.response?.status === 400) {
        if(error.response.data.message === "예약할 수 없습니다.") {
          alert("예약할 수 없는 날짜와 시간 입니다. 다시 확인해주세요.");
        } else if(error.response.data.message === "이미 등록된 예약이 있습니다.") {
          alert("회의실의 해당 날짜와 시간에는 이미 등록된 예약이 있습니다.");
        }
      } else if (error?.response?.status === 403 || error?.response?.status === 401) {
          alert(error.response.data.message);
          logout();
      } else {
        if (error?.response?.status !== 200) {
          alert("필수 항목을 모두 입력 후 예약하기를 눌러주세요.");
        }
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
                defaultValue={formData.paymentType === "paid" ? 2 : 1}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    paymentType: e.target.value === 2 ? "paid" : "free",
                  })
                }
                options={[
                  {
                    value: 1,
                    label:
                      dict("work.guestservices.meetingroom.type1") +
                      ` ( ${dict("work.guestservices.meetingroom.type1_time1")} : 10${dict("work.guestservices.meetingroom.type1_time2")} )`,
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
                <DatePicker
                  picker="time"
                  format="HH:mm"
                  placeholder="시작 시간 선택"
                  value={formData.resveStartTime ? dayjs(formData.resveStartTime, "HH:mm:ss") : null}
                  onChange={handleStartTimeChange}
                  showTime={{
                    format: "HH:mm",
                    disabledHours: () => Array.from({ length: 10 }, (_, i) => i).concat(Array.from({ length: 3 }, (_, i) => i + 21)),
                    disabledMinutes: (hour) => (hour >= 9 && hour <= 17 ? Array.from({ length: 60 }, (_, i) => i).filter(i => i !== 0 ) : Array.from({ length: 60 }, (_, i) => i)),
                  }}
                  className="w-full"
                /> ~

                <DatePicker
                  picker="time"
                  format="HH:mm"
                  placeholder="종료 시간"
                  value={formData.resveEndTime ? dayjs(formData.resveEndTime, "HH:mm:ss") : null}
                  disabled
                  className="w-full"
                />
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
                onChange={(value) => setFormData({ ...formData, roomId: value })}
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
                onChange={(e) => setFormData({
                  ...formData,
                  numberVisitors: e.target.value.replace(/\D/g, "")
                })}
                className="p-2.5 rounded border w-full"
              />
            </dd>
          </dl>
        </li>

        <li className="w-full">
          <dl className="flex flex-col gap-[18px]">
            <dt className="text-f16 font-medium">{'사용자'}</dt>
            <dd className="text-f14">
              <Input
                value={'사용자' || ''}
                placeholder={dict("work.guestservices.meetingroom.userPlaceholder")}
                className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey w-full text-themeblack box-border flex-1"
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
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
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
          <button
            className="bg-black text-white px-4 py-2 rounded"
            onClick={updateSchedule}
          >
            수정하기
          </button>
        ) : (
          <button
            className="bg-black text-white px-4 py-2 rounded"
            onClick={saveSchedule}
          >
            {dict("work.guestservices.meetingroom.confirm")}
          </button>
        )}
      </div>
    </div>
  );
}

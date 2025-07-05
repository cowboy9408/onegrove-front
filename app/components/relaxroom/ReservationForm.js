"use client";
import React, { useState, useEffect } from "react";
import _axios from "@/app/lib/axios";
import { useLocale } from "next-intl";
import { Input, DatePicker, Select } from "antd";
import moment from 'moment';
import dayjs from "dayjs";

const { Option } = Select;

export default function ReservationForm({
  isModify,
  formData,
  setFormData,
  onClose,
  logout,
  userInfo,
  dict,
  selectedRoom,
  meetingRoom,
}) {
  const [roomInfoList, setRoomInfoList] = useState([]);
  const [isRoomInfoDisabled, setIsRoomInfoDisabled] = useState(false);
  const currentLocale = useLocale();

  const today = dayjs();
  const nextMonthEnd = today.add(1, "month").endOf("month");

  useEffect(() => {
    if (selectedRoom) {
      _axios
        .get(`/api/v1/sleep/reserve/room-info-list?roomId=${selectedRoom}`)
        .then((res) => {
          const list = res.data?.data || [];
          setRoomInfoList(list);
          if (list.length > 0) {
            const firstRoomInfo = list[0];
            setFormData((prev) => ({
              ...prev,
              roomId: selectedRoom,
              roomInfoId: firstRoomInfo.roomInfoId,
            }));
            setIsRoomInfoDisabled(false);
          } else {
            setIsRoomInfoDisabled(true);
          }
        });
    }
  }, [selectedRoom]);

  // 수정 모드일 때 formData.roomId가 있으면 해당 roomId로 roomInfoList를 불러오기
  useEffect(() => {
    if (isModify && formData?.roomId && !selectedRoom) {
      _axios
        .get(`/api/v1/sleep/reserve/room-info-list?roomId=${formData.roomId}`)
        .then((res) => {
          const list = res.data?.data || [];
          setRoomInfoList(list);
          if (list.length > 0) {
            setIsRoomInfoDisabled(false);
          } else {
            setIsRoomInfoDisabled(true);
          }
        });
    }
  }, [isModify, formData?.roomId, selectedRoom]);

  const saveSchedule = async () => {
    try {
      const res = await _axios.post("/api/v1/sleep/reserve/insert", {
        roomInfoId: formData.roomInfoId,
        reserveDt: formData.reserveDt,
        reserveTime: formData.reserveTime,
      });
      if (res.status === 200) {
        alert(res.data.message);
        onClose();
      } else {
        alert(res?.response?.data?.message || res?.data?.message || "예약이 실패되었습니다. 다시시도 해주세요.");
      }
    } catch (error) {
      if(error?.response?.data?.message === "해당 날짜에 이미 예약한 수면실이 있습니다."){
        alert("Relax Room은 1일 1회만 예약 가능합니다.");
      } else {
        alert(error?.response?.data?.message || error?.data?.message || "예약이 실패되었습니다. 다시시도 해주세요.");
      }
      if ([401, 403].includes(error?.response?.status)) logout();
    }
  };

  const updateSchedule = async () => {
    try {
      const res = await _axios.post(`/api/v1/sleep/reserve/update`, {
        id: formData.id,
        roomInfoId: formData.roomInfoId,
        reserveDt: formData.reserveDt,
        reserveTime: formData.reserveTime,
      });
      if (res.status === 200) {
        alert(res.data.message);
        onClose();
      } else {
        alert(res?.response?.data?.message || res?.data?.message || "수정이 실패되었습니다. 다시시도 해주세요.");
      }
    } catch (error) { 
      if(error?.response?.data?.message === "해당 날짜에 이미 예약한 수면실이 있습니다."){
        alert("Relax Room은 1일 1회만 예약 가능합니다.");
      } else {
        alert(error?.response?.data?.message || error?.data?.message || "수정이 실패되었습니다. 다시시도 해주세요.");
      }
      if ([401, 403].includes(error?.response?.status)) logout();
    }
  };

  const cancelSchedule = async () => {
    try {
      const res = await _axios.get(`/api/v1/sleep/reserve/delete?id=${formData.id}`);
      if (res.status === 200) {
        alert(res.data.message);
        onClose();
      } else {
        alert(res?.response?.data?.message || res?.data?.message || "예약 취소가 실패되었습니다. 다시시도 해주세요.");
      }
    } catch (error) {
      alert(error?.response?.data?.message || error?.data?.message || "예약 취소가 실패되었습니다. 다시시도 해주세요.");
      if ([401, 403].includes(error?.response?.status)) logout();
    }
  };

  return (
    <div className="guestmodal px-[16px] pb-[20px]">
      <h4 className="text-f14 text-[#828282] mb-[40px]">
        Relax Room은 하루 50분 1회만 예약 가능합니다.
      </h4>

      <ul className="flex flex-col gap-[20px] items-start">
        <li className="w-full flex gap-[20px]">
          <dl className="flex flex-col gap-[18px] w-full">
            <dt className="text-f16 font-medium">Relax Room 선택</dt>
            <dd>
              <Select
                value={selectedRoom || formData?.roomId}
                onChange={(value) => {
                  setFormData((prev) => ({
                    ...prev,
                    roomId: value,
                    roomInfoId: null,
                  }));
                }}
                className="w-full inputselect"
              >
                {meetingRoom?.map((room) => (
                  <Option key={room.id} value={room.id} className="inputoption">
                    {room.location} {room.roomName || room.name}
                  </Option>
                ))}
              </Select>
            </dd>
          </dl>

          <dl className="flex flex-col gap-[18px] w-full">
            <dt className="text-f16 font-medium">Relax Room 호실 선택</dt>
            <dd>
              <Select
                value={formData.roomInfoId}
                onChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    roomInfoId: value,
                  }))
                }
                className="w-full inputselect"
                disabled={isRoomInfoDisabled}
              >
                {roomInfoList.map((info) => (
                  <Option key={info.roomInfoId} value={info.roomInfoId}  className="inputoption">
                    {info.roomName}
                  </Option>
                ))}
              </Select>
            </dd>
          </dl>
        </li>

       <li className="w-full flex gap-[20px]">
          <dl className="flex flex-col gap-[18px] w-full">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.date")}</dt>
            <dd>
              <DatePicker
                value={formData.reserveDt ? dayjs(formData.reserveDt) : null}
                onChange={(date, dateString) =>
                  setFormData((prev) => ({
                    ...prev,
                    reserveDt: dateString,
                  }))
                }
                disabledDate={(current)  => {
                  return current && (current < moment().startOf('day') || current > moment().endOf('day'));
                }}
                allowClear={false}
                // disabledDate={(current) =>
                //   current && current < dayjs().startOf("day")
                // }
                className="w-full"
              />
            </dd>
          </dl>

          <dl className="flex flex-col gap-[18px] w-full">
            <dt className="text-f16 font-medium">시간 선택</dt>
            <dd>
              <Select
                placeholder="시간 선택"
                value={formData.reserveTime}
                onChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    reserveTime: value,
                  }))
                }
                className="w-full inputselect"
              >
                {Array.from({ length: 9 }).map((_, idx) => {
                  const time = `${(9 + idx).toString().padStart(2, "0")}:00`;
                  return (
                    <Option key={time} value={time} className="inputoption">
                      {time}
                    </Option>
                  );
                })}
              </Select>
            </dd>
          </dl>
        </li>

        <li className="w-full flex flex-col gap-[18px]">
          <dt className="text-f16 font-medium">전화번호</dt>
          <dd>{userInfo?.tel || "010-0000-0000"}</dd>
        </li>
      </ul>

      <div className="mt-6 text-center text-[#CC0000]">
        원그로브 Relax Room 이용 시 신분증을 통한 본인 확인을 하고 있습니다. 신분증을 꼭 지참해주세요.
      </div>

      <div className="mt-6 text-center gap-[20px]">
        {isModify ? (
          <>
            <button className="bg-[#3C3A34] text-white px-4 py-2 rounded mr-2" onClick={updateSchedule}>
              수정하기
            </button>
            <button className="bg-[#D2CDC7] text-themeBlack px-4 py-2 rounded" onClick={cancelSchedule}>
              예약취소
            </button>
          </>
        ) : (
          <button className="bg-black text-white px-4 py-2 rounded" onClick={saveSchedule}>
            {dict("work.guestservices.meetingroom.confirm")}
          </button>
        )}
      </div>
    </div>
  );
}

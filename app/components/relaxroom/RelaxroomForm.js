"use client";
import React, { useState, useEffect } from "react";
import _axios from "@/app/lib/axios";
import { useLocale } from "next-intl";
import { Input, DatePicker, Select } from "antd";
import moment from "moment";
import dayjs from "dayjs";
import Image from "next/image";
import selectArrow from "@images/icon/icon-20-select-arrow.svg";
import selectArrowMo from "@images/icon/icon-18-select-arrow.svg";
import calendar from "@images/icon/icon-20-calendar.svg";
import calendarMo from "@images/icon/icon-18-calendar.svg";

const { Option } = Select;

export default function RelaxroomForm({
  isModify,
  formData,
  setFormData,
  onClose,
  logout,
  userInfo,
  dict,
  selectedRoom,
  meetingRoom,
  refreshSlotData,
  selectedRoomInfo,
  reservedTimes,
  myReservedTime,
}) {
  const [roomInfoList, setRoomInfoList] = useState([]);
  const [isRoomInfoDisabled, setIsRoomInfoDisabled] = useState(false);
  const [reservedRoomInfos, setReservedRoomInfos] = useState([]);
  const currentLocale = useLocale();

  const today = dayjs();
  const nextMonthEnd = today.add(1, "month").endOf("month");

  useEffect(() => {
    const roomId = formData?.roomId || selectedRoom;
    if (roomId && formData?.reserveDt) {
      // 호실 목록 가져오기
      _axios
        .get(`/api/v1/sleep/reserve/room-info-list?roomId=${roomId}`)
        .then((res) => {
          const list = res.data?.data || [];

          // 선택된 Relax Room 정보 찾기
          const selectedRoom = meetingRoom?.find((room) => room.id === roomId);

          // 성별에 따라 호실 목록 필터링
          let filteredList = list;
          if (selectedRoom?.name) {
            const isFemaleRoom = selectedRoom.name.includes("여자");
            const maxRooms = isFemaleRoom ? 7 : 8;
            filteredList = list.slice(0, maxRooms);
          }

          setRoomInfoList(filteredList);

          // 예약된 호실 정보 가져오기
          _axios
            .get(
              `/api/v1/sleep/reserve/count?roomId=${roomId}&reserveDt=${formData.reserveDt}`,
            )
            .then((countRes) => {
              const reservedData = countRes.data?.data || [];
              setReservedRoomInfos(reservedData);
            })
            .catch((error) => {
              console.error("예약 정보 가져오기 실패:", error);
              setReservedRoomInfos([]);
            });

          if (filteredList.length > 0) {
            // 수정 모드에서 기존 roomInfoId가 있으면 유지
            let targetRoomInfo = filteredList.find(
              (info) => info.roomInfoId === formData?.roomInfoId,
            );

            // roomInfoId가 없거나 찾을 수 없으면 첫 번째 호실 선택
            if (!targetRoomInfo) {
              targetRoomInfo = filteredList[0];
            }

            setFormData((prev) => ({
              ...prev,
              roomId: roomId,
              roomInfoId: targetRoomInfo.roomInfoId,
            }));
            setIsRoomInfoDisabled(false);
          } else {
            setIsRoomInfoDisabled(true);
          }
        });
    }
  }, [
    selectedRoom,
    formData?.roomId,
    formData?.reserveDt,
    selectedRoomInfo,
    meetingRoom,
  ]);

  // 수정 모드에서 내 예약 시간이 있으면 자동으로 설정
  useEffect(() => {
    if (isModify && myReservedTime?.reserveTime) {
      const myTime = myReservedTime.reserveTime.slice(0, 5); // HH:mm 형식으로 변환
      setFormData((prev) => ({
        ...prev,
        reserveTime: myTime,
      }));
    }
  }, [isModify, myReservedTime]);

  const saveSchedule = async () => {
    try {
      const res = await _axios.post("/api/v1/sleep/reserve/insert", {
        roomInfoId: formData.roomInfoId,
        reserveDt: formData.reserveDt,
        reserveTime: formData.reserveTime,
        roomId: formData.roomId || selectedRoom,
      });
      if (res.status === 200) {
        alert(res.data.message);
        await refreshSlotData();
        onClose();
      } else {
        alert(
          res?.response?.data?.message ||
            res?.data?.message ||
            "예약이 실패되었습니다. 다시시도 해주세요.",
        );
      }
    } catch (error) {
      if (
        error?.response?.data?.message ===
        "해당 날짜에 이미 예약한 수면실이 있습니다."
      ) {
        alert(dict("work.forms.relaxroomForm.validation.oneDayOneReservation"));
      } else {
        alert(
          error?.response?.data?.message ||
            error?.data?.message ||
            dict("work.forms.relaxroomForm.validation.reservationFailed"),
        );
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
        roomId: formData.roomId || selectedRoom,
      });
      if (res.status === 200) {
        alert(res.data.message);
        await refreshSlotData();
        onClose();
      } else {
        alert(
          res?.response?.data?.message ||
            res?.data?.message ||
            "수정이 실패되었습니다. 다시시도 해주세요.",
        );
      }
    } catch (error) {
      if (
        error?.response?.data?.message ===
        "해당 날짜에 이미 예약한 수면실이 있습니다."
      ) {
        alert("Relax Room은 1일 1회만 예약 가능합니다.");
      } else {
        alert(
          error?.response?.data?.message ||
            error?.data?.message ||
            "수정이 실패되었습니다. 다시시도 해주세요.",
        );
      }
      if ([401, 403].includes(error?.response?.status)) logout();
    }
  };

  const cancelSchedule = async () => {
    try {
      const res = await _axios.get(
        `/api/v1/sleep/reserve/delete?id=${formData.id}`,
      );
      if (res.status === 200) {
        alert(res.data.message);
        await refreshSlotData();
        onClose();
      } else {
        alert(
          res?.response?.data?.message ||
            res?.data?.message ||
            "예약 취소가 실패되었습니다. 다시시도 해주세요.",
        );
      }
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          error?.data?.message ||
          "예약 취소가 실패되었습니다. 다시시도 해주세요.",
      );
      if ([401, 403].includes(error?.response?.status)) logout();
    }
  };

  return (
    <div className="guestmodal lg:px-4 lg:pb-5">
      <h4 className="text-f14 text-themeGray82 mb-6 lg:mb-10">
        Relax Room은 하루 50분 1회만 예약 가능합니다.
      </h4>

      <ul className="flex flex-col gap-[20px] items-start">
        <li className="w-full flex gap-4 lg:gap-5 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              Relax Room 선택
            </dt>
            <dd>
              <Select
                value={formData?.roomId || selectedRoom}
                onChange={(value) => {
                  setFormData((prev) => ({
                    ...prev,
                    roomId: value,
                    roomInfoId: null,
                  }));
                  // roomId가 변경되면 호실 목록을 다시 불러옴
                  _axios
                    .get(`/api/v1/sleep/reserve/room-info-list?roomId=${value}`)
                    .then((res) => {
                      const list = res.data?.data || [];

                      // 선택된 Relax Room 정보 찾기
                      const selectedRoom = meetingRoom?.find(
                        (room) => room.id === value,
                      );

                      // 성별에 따라 호실 목록 필터링
                      let filteredList = list;
                      if (selectedRoom?.name) {
                        const isFemaleRoom = selectedRoom.name.includes("여자");
                        const maxRooms = isFemaleRoom ? 7 : 8;
                        filteredList = list.slice(0, maxRooms);
                      }

                      setRoomInfoList(filteredList);

                      // 예약된 호실 정보 가져오기
                      if (formData?.reserveDt) {
                        _axios
                          .get(
                            `/api/v1/sleep/reserve/count?roomId=${value}&reserveDt=${formData.reserveDt}`,
                          )
                          .then((countRes) => {
                            const reservedData = countRes.data?.data || [];
                            setReservedRoomInfos(reservedData);
                          })
                          .catch((error) => {
                            console.error("예약 정보 가져오기 실패:", error);
                            setReservedRoomInfos([]);
                          });
                      }

                      if (filteredList.length > 0) {
                        // 수정 모드에서 기존 roomInfoId가 있으면 유지
                        let targetRoomInfo = filteredList.find(
                          (info) => info.roomInfoId === formData?.roomInfoId,
                        );

                        // roomInfoId가 없거나 찾을 수 없으면 첫 번째 호실 선택
                        if (!targetRoomInfo) {
                          targetRoomInfo = filteredList[0];
                        }

                        setFormData((prev) => ({
                          ...prev,
                          roomInfoId: targetRoomInfo.roomInfoId,
                        }));
                        setIsRoomInfoDisabled(false);
                      } else {
                        setIsRoomInfoDisabled(true);
                      }
                    });
                }}
                suffixIcon={
                  <Image
                    width={24}
                    height={24}
                    alt={"icon"}
                    src={selectArrow}
                    className="-mt-2"
                  />
                }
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

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              Relax Room 호실 선택
            </dt>
            <dd>
              <Select
                value={formData.roomInfoId}
                onChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    roomInfoId: value,
                  }))
                }
                suffixIcon={
                  <Image
                    width={24}
                    height={24}
                    alt={"icon"}
                    src={selectArrow}
                    className="-mt-2"
                  />
                }
                className="w-full inputselect"
                disabled={isRoomInfoDisabled}
              >
                {roomInfoList.map((info) => {
                  // 시간이 선택되었을 때 해당 시간대에 예약된 호실인지 확인
                  const isTimeSelected = formData?.reserveTime;
                  let isDisabled = false;

                  if (isTimeSelected) {
                    // 해당 시간대에 예약된 호실인지 확인
                    const isReservedAtTime = reservedRoomInfos.some(
                      (reserved) =>
                        reserved.reserveTime.startsWith(isTimeSelected) &&
                        reserved.roomInfoId === info.roomInfoId,
                    );

                    // 내 예약이면서 수정 모드가 아닌 경우는 disable
                    const isMyReservation =
                      myReservedTime?.roomInfoId === info.roomInfoId &&
                      myReservedTime?.reserveTime.startsWith(isTimeSelected);

                    if (isReservedAtTime && !isMyReservation) {
                      isDisabled = true;
                    }
                  }

                  return (
                    <Option
                      key={info.roomInfoId}
                      value={info.roomInfoId}
                      className="inputoption"
                      disabled={isDisabled}
                    >
                      {info.roomName}
                      {isDisabled && " (예약됨)"}
                    </Option>
                  );
                })}
              </Select>
            </dd>
          </dl>
        </li>

        <li className="w-full flex gap-4 lg:gap-5 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">
              {dict("work.guestservices.meetingroom.date")}
            </dt>
            <dd>
              <DatePicker
                value={formData.reserveDt ? dayjs(formData.reserveDt) : null}
                onChange={(date, dateString) => {
                  setFormData((prev) => ({
                    ...prev,
                    reserveDt: dateString,
                  }));

                  // 날짜가 변경되면 예약 정보를 다시 가져오기
                  const roomId = formData?.roomId || selectedRoom;
                  if (roomId && dateString) {
                    _axios
                      .get(
                        `/api/v1/sleep/reserve/count?roomId=${roomId}&reserveDt=${dateString}`,
                      )
                      .then((countRes) => {
                        const reservedData = countRes.data?.data || [];
                        setReservedRoomInfos(reservedData);
                      })
                      .catch((error) => {
                        console.error("예약 정보 가져오기 실패:", error);
                        setReservedRoomInfos([]);
                      });
                  }
                }}
                disabledDate={(current) => {
                  return (
                    current &&
                    (current < moment().startOf("day") ||
                      current > moment().endOf("day"))
                  );
                }}
                allowClear={false}
                // disabledDate={(current) =>
                //   current && current < dayjs().startOf("day")
                // }
                className="w-full lg:h-[41px] h-[34px]"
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
              />
            </dd>
          </dl>

          <dl className="flex flex-col gap-2 w-full">
            <dt className="text-f14 lg:text-f16 font-medium">시간 선택</dt>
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
                suffixIcon={
                  <Image
                    width={24}
                    height={24}
                    alt={"icon"}
                    src={selectArrow}
                    className="-mt-2"
                  />
                }
                className="w-full inputselect"
              >
                {(() => {
                  const now = dayjs();
                  const isToday =
                    formData.reserveDt === now.format("YYYY-MM-DD");
                  const currentHour = now.hour();
                  const currentMinute = now.minute();

                  // 9시부터 17시까지의 시간 옵션 생성
                  const timeOptions = [];
                  for (let hour = 9; hour <= 17; hour++) {
                    const time = `${hour.toString().padStart(2, "0")}:00`;

                    // 호실이 선택되었을 때 해당 호실에서 예약된 시간인지 확인
                    const isRoomSelected = formData?.roomInfoId;
                    let isDisabled = false;

                    if (isRoomSelected) {
                      // 선택된 호실에서 해당 시간에 예약이 있는지 확인
                      const isReservedInRoom = reservedRoomInfos.some(
                        (reserved) =>
                          reserved.reserveTime.startsWith(time) &&
                          reserved.roomInfoId === isRoomSelected,
                      );

                      // 내 예약이면서 수정 모드가 아닌 경우는 disable
                      const isMyReservation =
                        myReservedTime?.roomInfoId === isRoomSelected &&
                        myReservedTime?.reserveTime.startsWith(time);

                      if (isReservedInRoom && !isMyReservation) {
                        isDisabled = true;
                      }
                    } else {
                      // 호실이 선택되지 않은 경우 기존 로직 사용
                      const isReserved = reservedTimes?.some((reserved) =>
                        reserved.reserveTime.startsWith(time),
                      );

                      const isMyReserved =
                        myReservedTime?.reserveTime &&
                        myReservedTime.reserveTime.startsWith(time);

                      if (isReserved && !isMyReserved) {
                        isDisabled = true;
                      }
                    }

                    // 오늘 날짜인 경우 현재 시간 이전은 disabled
                    if (isToday) {
                      if (
                        hour < currentHour ||
                        (hour === currentHour && currentMinute >= 50)
                      ) {
                        isDisabled = true;
                      }
                    }

                    // 내 예약이지만 수정 모드가 아닌 경우 disabled
                    const isMyReserved =
                      myReservedTime?.reserveTime &&
                      myReservedTime.reserveTime.startsWith(time);
                    if (isMyReserved && !isModify) {
                      isDisabled = true;
                    }

                    // 내 예약이면서 수정 모드인 경우 선택된 상태로 표시
                    if (isMyReserved && isModify) {
                      timeOptions.push(
                        <Option
                          key={time}
                          value={time}
                          className="inputoption"
                          disabled={false}
                        >
                          {time} {dict("work.relaxroom.myReservation")}
                        </Option>,
                      );
                      continue; // 다음 반복으로 넘어감
                    }

                    // 시간 옵션 생성 (내 예약이면서 수정 모드가 아닌 경우는 제외)
                    if (
                      (!isToday ||
                        hour > currentHour ||
                        (hour === currentHour && currentMinute < 50)) &&
                      !(isMyReserved && !isModify)
                    ) {
                      timeOptions.push(
                        <Option
                          key={time}
                          value={time}
                          className="inputoption"
                          disabled={isDisabled}
                        >
                          {time}
                          {isDisabled && " (예약됨)"}
                        </Option>,
                      );
                    }
                  }

                  return timeOptions;
                })()}
              </Select>
            </dd>
          </dl>
        </li>

        <li className="w-full flex flex-col gap-2">
          <dt className="text-f14 lg:text-f16 font-medium">전화번호</dt>
          <dd className="font-semibold">{userInfo?.tel || "010-0000-0000"}</dd>
        </li>
      </ul>

      <div className="mt-6 lg:mt-10 text-center text-[#CC0000]">
        Relax Room 이용 시 본인 확인을 하고 있습니다. 사원증 또는 명함을 꼭
        지참해주세요.
      </div>

      <div className="mt-2 text-center gap-3">
        {isModify ? (
          <>
            <button
              className="bg-[#3C3A34] text-white px-4 py-2 rounded mr-2"
              onClick={updateSchedule}
            >
              수정하기
            </button>
            <button
              className="bg-[#D2CDC7] text-themeBlack px-4 py-2 rounded"
              onClick={cancelSchedule}
            >
              예약취소
            </button>
          </>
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

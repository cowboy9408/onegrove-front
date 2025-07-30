"use client";
import React, { useState, useEffect } from "react";
import { Input, DatePicker, Select, Radio, Checkbox, Modal } from "antd";
import { useLocale } from "next-intl";
import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import _axios from "@/app/lib/axios";
import ModalPrivacy from "@/app/components/util/ModalPrivacy";
import ModalTerms from "@/app/components/util/ModalTerms";
dayjs.extend(isSameOrBefore);
import Image from "next/image";
import calendar from "@images/icon/icon-20-calendar.svg";
import calendarMo from "@images/icon/icon-18-calendar.svg";
import selectArrow from "@images/icon/icon-20-select-arrow.svg";
import selectArrowMo from "@images/icon/icon-18-select-arrow.svg";
import icoClose from "@images/icon/ic_close.svg";
import "./style.scss";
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
  setSelectedRoom,
  selectedLocation,
  setSelectedLocation,
  locationList,
  roomListByLocation,
  meetingRoom,
}) {
  const today = dayjs();
  const nextMonthEnd = today.add(1, "month").endOf("month");
  const currentLocale = useLocale();

  const [usertime, setUsertime] = useState(null);
  const [disabledTimes, setDisabledTimes] = useState([]);
  const [roomCapacity, setRoomCapacity] = useState(null);
  const [isFormValid, setIsFormValid] = useState(false);
  const [canModifyOrCancel, setCanModifyOrCancel] = useState(true);
  const [isThreeDay, setIsThreeDay] = useState(true);
  const [initPaymentType, setInitPaymentType] = useState("paid");
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);


  // 유저 남은 시간 및 최대 인원 조회
  const fetchRoomInfo = async (roomId = null, resveDate = null) => {
    const fallbackRoomId = roomId || formData?.roomId || meetingRoom?.[0]?.id;

    if (!fallbackRoomId) return;

    // formData에 roomId가 없었다면 초기화
    if (!formData?.roomId && fallbackRoomId) {
      setFormData((prev) => ({ ...prev, roomId: fallbackRoomId }));
    }

    const todayDate = dayjs().format("YYYY-MM-DD");
    const targetDate = resveDate || formData.resveDate || todayDate;
    

    const apiUrl = `/api/v1/meeting/room-info?roomId=${fallbackRoomId}&resvDate=${targetDate}`;

    try {
      const res = await _axios.get(apiUrl);
      if (res.data.success) {
        const { remainingTime, capacity } = res.data.data;
        setUsertime(remainingTime > 0 ? remainingTime : null);
        setRoomCapacity(capacity);

        console.log(remainingTime < 1, formData?.paymentType === "free", isModify);

        if (!(remainingTime < 1 && formData?.paymentType === "free" && isModify) && (!remainingTime || remainingTime <= 0)) {
          setFormData((prev) => ({ ...prev, paymentType: "paid" }));
        }

        const currentCount = Number(formData?.numberVisitors || 0);
        if (currentCount > capacity) {
          alert("사용 인원이 초과되어, 최대 인원으로 수정되었습니다.");
          setFormData((prev) => ({ ...prev, numberVisitors: String(capacity) }));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  

  useEffect(() => {
    setInitPaymentType(formData?.paymentType);
  }, []);

  

  // 예약 불가능 시간 조회
  const mutateTimeList = async (roomId = null, resveDate = null) => {
    const targetRoomId = roomId || formData?.roomId;
    const targetDate = resveDate || formData?.resveDate;
    
    if (!targetRoomId || !targetDate) return;
    
    try {
      const res = await _axios.get(`/api/v1/meeting?roomId=${targetRoomId}&isVip=N&lang=${currentLocale}`);
      if (res.data.success && res.data.data?.length) {
        const reserved = res.data.data
          .filter(item => item.resveDate === targetDate)
          .map(item => ({
            id: item.id,
            start: dayjs(item.resveStartTime, "HH:mm"),
            end: dayjs(item.resveEndTime, "HH:mm"),
          }));
        setDisabledTimes(reserved);
      } else {
        setDisabledTimes([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 겹치는 시간 여부 판단
  const isTimeDisabled = (start, end = null) => {
    return disabledTimes.some(({ start: ds, end: de, id }) => {
      if (formData?.id && formData?.id === id) return false;

      const dePlus1 = de.add(1, "hour");
      const dsMinus2 = ds.subtract(2, "hour");
      const dsMinus1 = ds.subtract(1, "hour");

      if (end) {
        return start.isBefore(dePlus1) && end.isAfter(dsMinus1);
      }
      return start.isAfter(dsMinus2) && start.isBefore(dePlus1);
    });
  };

  useEffect(() => {
    if (formData?.roomId || meetingRoom?.length > 0) {
      fetchRoomInfo();
    }
    if ((formData?.roomId || meetingRoom?.length > 0) && formData?.resveDate) {
      mutateTimeList();
    }

    // 3일전 판단 로직 (formData.resveDate가 존재할 때만)
    if (formData?.resveDate) {
      // 주말과 공휴일을 제외한 3일 계산
      const calculateBusinessDays = (startDate, days) => {
        const HOLIDAYS = [
          "2025-01-01",
          "2025-03-01", 
          "2025-05-05",
          "2025-06-06",
          "2025-08-15",
          "2025-10-03",
          "2025-10-09",
          "2025-12-25",
        ];
        
        let currentDate = dayjs(startDate);
        let businessDaysCount = 0;
        
        while (businessDaysCount < days) {
          currentDate = currentDate.add(1, "day");
          const dayOfWeek = currentDate.day(); // 0: 일요일, 6: 토요일
          const dateString = currentDate.format("YYYY-MM-DD");
          
          // 주말(토,일)이나 공휴일이 아닌 경우에만 카운트
          if (dayOfWeek !== 0 && dayOfWeek !== 6 && !HOLIDAYS.includes(dateString)) {
            businessDaysCount++;
          }
        }
        
        return currentDate;
      };
      
      const threeBusinessDaysAgo = calculateBusinessDays(dayjs(), 3);
      const resveDate = dayjs(formData.resveDate);
      const isAfterThreeBusinessDaysAgo = resveDate.isAfter(threeBusinessDaysAgo);
      setIsThreeDay(isAfterThreeBusinessDaysAgo);
    }
  }, [formData?.roomId, formData?.resveDate, meetingRoom]);


  useEffect(() => {
    if (formData?.roomId && formData?.resveDate) mutateTimeList();
  }, [formData?.roomId, formData?.resveDate]);

  // roomListByLocation이 변경될 때 첫 번째 방을 자동으로 선택
  useEffect(() => {
    if (roomListByLocation && roomListByLocation.length > 0) {
      const firstRoom = roomListByLocation[0];
      if (!selectedRoom || !roomListByLocation.find(room => room.id === selectedRoom)) {
        setSelectedRoom(firstRoom.id);
        setFormData(prev => ({ 
          ...prev, 
          roomId: firstRoom.id
          // 시간 초기화 제거 - disabled 체크 후 결정
        }));
        
        // 새로운 방이 선택되면 예약된 시간 조회 및 방 정보 조회
        if (formData?.resveDate) {
          mutateTimeList(firstRoom.id, formData.resveDate);
        }
        fetchRoomInfo(firstRoom.id, formData?.resveDate);
      }
    }
  }, [roomListByLocation]);
  
  // selectedRoom이 변경될 때 예약된 시간 조회 및 방 정보 조회
  useEffect(() => {
    if (selectedRoom) {
      fetchRoomInfo(selectedRoom, formData?.resveDate);
      if (formData?.resveDate) {
        mutateTimeList(selectedRoom, formData.resveDate);
      }
    }
  }, [selectedRoom, formData?.resveDate]);

  // disabledTimes가 변경될 때 현재 선택된 시간이 disabled인지 체크
  useEffect(() => {
    if (formData?.resveStartTime && formData?.resveEndTime) {
      const startTime = dayjs(formData.resveStartTime, "HH:mm:ss");
      const endTime = dayjs(formData.resveEndTime, "HH:mm:ss");
      
      // 현재 선택된 시간이 disabled인지 체크 (예약이 없는 경우에는 disabled되지 않음)
      if (disabledTimes.length > 0 && isTimeDisabled(startTime, endTime)) {
        setFormData(prev => ({
          ...prev,
          resveStartTime: null,
          resveEndTime: null
        }));
      }
    }
  }, [disabledTimes]);

  useEffect(() => {
    const {
      roomId,
      resveDate,
      resveStartTime,
      resveEndTime,
      content,
      numberVisitors,
      realUser,
      realUserTel,
      realUserEmail,
      paymentType,
      agreedPrivacyPolicy,
      agreedTerms,
    } = formData || {};

    const requiredFields = [
      roomId,
      resveDate,
      resveStartTime,
      resveEndTime,
      content,
      numberVisitors,
      realUser,
      realUserTel,
      realUserEmail,
      paymentType,
    ];

    // 모든 필수 항목이 true인 경우에만 버튼 활성화
    const isAllFilled = requiredFields.every((field) => field !== null && field !== "" && field !== undefined) &&
      isValidPhoneNumber(realUserTel || "") &&
      isValidEmail(realUserEmail || "") &&
      agreedPrivacyPolicy === "Y" &&
      agreedTerms === "Y";
    setIsFormValid(isAllFilled);

    // 수정/취소 가능 여부 체크
    if (resveDate) {
      const now = dayjs();
      const reserveDate = dayjs(resveDate);

      if (paymentType === "paid") {
        // 3일 전까지 수정/취소 가능
        setCanModifyOrCancel(now.isBefore(reserveDate.subtract(3, "day"), "day"));
      } else if (paymentType === "free") {
        // 당일은 수정/취소 불가
        setCanModifyOrCancel(!now.isSame(reserveDate, "day"));
      } else {
        setCanModifyOrCancel(true);
      }
    }
  }, [formData]);

  const saveSchedule = async () => {
    // 무료예약 시 사용시간 초과 체크
    if (formData.paymentType === "free") {
      const start = dayjs(formData.resveStartTime, "HH:mm:ss");
      const end = dayjs(formData.resveEndTime, "HH:mm:ss");
      const duration = end.diff(start, "hour");

      if (usertime !== null && duration > usertime) {
        alert("잔여 무료 시간이 부족합니다. 유료 예약을 선택하거나 시간을 조정해주세요.");
        return;
      }
    }

    try {
      // API 요청 시 하이픈이 포함된 형식으로 전송
      const submitData = {
        ...formData,
        tel: formData.realUserTel,
        email: formData.realUserEmail,
        realUserTel: formData.realUserTel,
        realUserEmail: formData.realUserEmail,
        status: "gs0101",
      };
      
      const res = await _axios.post("/api/v1/meeting/insert", submitData);
      alert(res.data.message);
      onClose();
    } catch (error) {
      const msg = error?.response?.data?.message;
      const status = error?.status;

      if (error.status === 400) {
        if (msg === "예약할 수 없습니다.") alert("예약할 수 없는 날짜와 시간입니다.");
        else if (msg === "이미 등록된 예약이 있습니다.") alert("이미 등록된 예약이 있습니다.");
        else alert(msg)
      } else if ([401, 403].includes(status)) {
        alert(msg);
        logout();
      } else {
        alert("필수 항목을 모두 입력 후 예약하기를 눌러주세요.");
      }
    }
  };

  const updateSchedule = async () => {
    if (
      !formData?.userId ||
      !formData?.roomId ||
      !userInfo?.companyId ||
      !formData?.paymentType ||
      !formData?.resveDate ||
      !formData?.resveStartTime ||
      !formData?.resveEndTime ||
      !formData?.content ||
      !formData?.numberVisitors ||
      !formData?.realUser ||
      !formData?.realUserTel ||
      !formData?.realUserEmail
    ) {
      alert("필수 항목을 모두 입력 후 예약하기를 눌러주세요.");
      return;
    }
    

    const payload = {
      id: formData?.id,
      userId: formData?.userId,
      roomId: formData?.roomId,
      companyId: userInfo?.companyId || 119,
      paymentType: formData?.paymentType,
      resveDate: formData?.resveDate,
      resveStartTime: formData?.resveStartTime,
      resveEndTime: formData?.resveEndTime,
      content: formData?.content,
      numberVisitors: Number(formData?.numberVisitors),
      realUser: formData?.realUser,
      realUserTel: formData?.realUserTel,
      realUserEmail: formData?.realUserEmail,
      note: formData?.note || "",
    };

    try {
      const res = await _axios.post("/api/v1/meeting/update", payload);
      alert(res.data.message);
      onClose();
    } catch (error) {
      const msg = error?.response?.data?.message || error?.response?.data?.error;
      const status = error?.status;
      if (status === 400) {
        if (msg === "예약할 수 없습니다.") alert("예약할 수 없는 날짜와 시간입니다.");
        else if (msg === "남은 무료 예약 시간이 없습니다. 유료 예약으로 신청 바랍니다.") alert("잔여 무료 시간이 부족합니다. 유료 예약을 선택하거나 시간을 조정해주세요.");
        else alert(msg);
      } else if ([401, 403].includes(status)) {
        alert(msg);
        logout();
      } else {
        alert(msg);
      }
    }
  };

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
    return cleaned.length > 10 && cleaned.startsWith('0');
  };

  // 이메일 형식 validation 함수
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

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

  return (
    <div className="guestmodal px-[-4px] lg:px-[16px] pb-[20px]">
      <ul className="flex flex-col gap-[16px] lg:gap-[20px] items-start">
        <li className="w-full">
          <dl className="flex flex-col gap-[4px] lg:gap-[18px]">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.type")}</dt>
            <dd className="text-f14 pb-[10px]">
              <Radio.Group
                value={formData?.paymentType === "paid" ? 2 : 1}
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
                      dict("work.guestservices.meetingroom.type1") + (usertime
                        ? ` (${dict("work.guestservices.meetingroom.type1_time1")} : ${usertime}${dict("work.guestservices.meetingroom.type1_time2")})`
                        : ` (${dict("work.guestservices.meetingroom.type1_time1")} : 0${dict("work.guestservices.meetingroom.type1_time2")})`),
                    disabled: (!usertime && !(initPaymentType === "free" && isModify))
                  },
                  { value: 2, label: dict("work.guestservices.meetingroom.type2") },
                ]}
                className="flex flex-col lg:grid lg:grid-cols-2 gap-[8px] w-full lg:items-center"
              />
            </dd>
          </dl>
        </li>

        <li className="w-full">
          <dl className="flex flex-col gap-[4px] lg:gap-[18px]">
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
          <dl className="flex flex-col gap-[4px] lg:gap-[18px] w-full">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.date")}</dt>
            <dd className="flex flex-col gap-[5px]">
              <div className="flex gap-[8px] lg:gap-[20px] flex-col lg:flex-row">
                <div className="w-full">
                  <DatePicker
                    locale={dayjs.locale()}
                    value={formData.resveDate ? dayjs(formData.resveDate) : null}
                    onChange={(date, dateString) => {
                      setFormData({ ...formData, resveDate: dateString, resveStartTime: null, resveEndTime: null });
                      
                      // 예약일이 변경되면 예약된 시간 조회 및 방 정보 조회
                      if (selectedRoom && dateString) {
                        fetchRoomInfo(selectedRoom, dateString);
                        mutateTimeList(selectedRoom, dateString);
                      }
                    }}
                    disabledDate={(current) =>
                      // 오늘 이전 + 한 달 뒤 이후 + 주말(0: 일, 6: 토) 비활성화
                      current <= today.endOf("day") ||
                      current > nextMonthEnd ||
                      [0, 6].includes(current.day())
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
                    className="w-full !h-[32px] lg:!h-[41px]"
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
                    className="w-full !h-[32px] lg:!h-[41px]"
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
              </div>
              {(formData.paymentType === "paid" && !isThreeDay) && (
                <div className="text-f14 text-[#CC0000]">
                  유료 예약 시 오늘 기준 영업일 3일 이내 수정 및 삭제 불가하며 별도의 수수료가 발생됩니다.
                </div>
              )}
              
              
            </dd>
          </dl>
        </li>

        <li className="w-full flex gap-[8px] lg:gap-[20px] flex-col lg:flex-row">
          <dl className="flex flex-col gap-[4px] lg:gap-[18px] w-full">
            <dt className="text-f16 font-medium">Meeting Room</dt>
            <dd className="text-f14 flex flex-col lg:flex-row gap-2">
              <Select
                value={selectedLocation}
                onChange={value => setSelectedLocation(value)}
                placeholder="오피스 선택"
                className="w-full !h-[32px] lg:!h-[41px]"
                style={{ width: '100%' }}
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
                {(locationList || []).map(loc => (
                  <Option key={loc.code} value={loc.code} className="inputoption">{loc.location}</Option>
                ))}
              </Select>
              <Select
                value={selectedRoom ? String(selectedRoom) : ""}
                onChange={async (value) => {
                  const newRoomId = Number(value);
                  setSelectedRoom(newRoomId);
                  setFormData(prev => ({ 
                    ...prev, 
                    roomId: newRoomId
                    // 시간 초기화 제거 - disabled 체크 후 결정
                  }));
                  
                  // 방이 변경되면 예약된 시간 조회 및 방 정보 조회
                  fetchRoomInfo(newRoomId, formData?.resveDate);
                  if (formData?.resveDate) {
                    await mutateTimeList(newRoomId, formData.resveDate);
                  }
                }}
                placeholder="회의실 선택"
                className="w-full !h-[32px] lg:!h-[41px]"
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
                style={{ width: '100%' }}
              >
                {(roomListByLocation || []).map(room => (
                  <Option key={room.id} value={String(room.id)} className="inputoption">{room.roomName}</Option>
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
                type="number"
                min={1}
                max={roomCapacity || 99}
                onChange={(e) => {
                  let val = e.target.value.replace(/\D/g, "");
                  const num = Number(val);
                  if (roomCapacity && num > roomCapacity) {
                    alert("사용 인원이 초과되어, 최대 인원으로 수정되었습니다.");
                    val = String(roomCapacity);
                  }
                  setFormData({ ...formData, numberVisitors: val });
                }}
                className="p-2.5 rounded border w-full"
              />
            </dd>
          </dl>
        </li>

        <li className="w-full">
          <dl className="flex flex-col gap-[4px] lg:gap-[18px]">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.user")}</dt>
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

        <li className="w-full flex gap-3 lg:gap-5 flex-wrap lg:flex-nowrap">
          <dl className="flex flex-col gap-[4px] lg:gap-[18px] w-full">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.email")}</dt>
            <dd className="text-f14">
              <Input
                placeholder={dict("work.guestservices.meetingroom.emailPlaceholder")}
                value={formData?.realUserEmail || ""}
                maxLength={50}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    realUserEmail: e.target.value,
                  })
                }
                className={`p-2.5 rounded border w-full ${
                  formData?.realUserEmail && !isValidEmail(formData?.realUserEmail)
                    ? "border-red-500"
                    : ""
                }`}
              />
              {formData?.realUserEmail && !isValidEmail(formData?.realUserEmail) && (
                <p className="text-red-500 text-xs mt-1">
                  유효한 이메일 형식을 입력해주세요.
                </p>
              )}
            </dd>
          </dl>

          <dl className="flex flex-col gap-[4px] lg:gap-[18px] w-full">
            <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.phone")}</dt>
            <dd className="">
              <Input
                placeholder={dict("work.guestservices.meetingroom.phonePlaceholder")}
                value={formData?.realUserTel ? formatPhoneNumber(formData.realUserTel) : "010-"}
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
                    realUserTel: onlyNumbers,
                  });
                }}
                className={`p-2.5 rounded border w-full ${
                  formData?.realUserTel && !isValidPhoneNumber(formData?.realUserTel)
                    ? "border-red-500"
                    : ""
                }`}
              />
              {formData?.realUserTel && !isValidPhoneNumber(formData?.realUserTel) && (
                <p className="text-red-500 text-xs mt-1">
                  유효한 전화번호 형식을 입력해주세요.
                </p>
              )}
            </dd>
          </dl>
        </li>

        <li className="w-full">
          <dl className="flex flex-col gap-[4px] lg:gap-[18px]">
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

      {/* 동의사항 섹션 */}
      <div className="lg:mt-10 mt-8 bg-[#E6E2E14D] lg:p-6 p-5">
        <h4 className="text-f16 font-semibold text-themeBlack">
          {dict("work.guestservices.meetingroom.agreement")}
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
                className="text-themeBlack"
                onClick={(e) => {
                  e.stopPropagation();
                  showModal("privacy");
                }}
              >
                <span className={`${currentLocale==='ko' ? 'underline' : ''}`}>{dict("work.guestservices.visitor.privacyConsent")}</span>
                <span className={`${currentLocale==='ko' ? '' : 'underline ml-[4px]'}`}>{dict("work.guestservices.visitor.privacyConsent2")}</span>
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
                className="text-themeBlack"
                onClick={(e) => {
                  e.stopPropagation();
                  showModal("terms");
                }}
              >
                <span className={`${currentLocale==='ko' ? 'underline' : ''}`}>{dict("work.guestservices.visitor.termsConsent")}</span>
                <span className={`${currentLocale==='ko' ? '' : 'underline ml-[4px]'}`}>{dict("work.guestservices.visitor.termsConsent2")}</span>
              </button>
            </Checkbox>
          </div>
        </div>
      </div>

      {/* <div className="mt-6 text-center text-[#CC0000]">
        {formData.paymentType === "paid"
          ? "유료 예약 이용 3일 전부터 예약 수정 또는 취소가 불가능합니다."
          : "무료 예약 이용 당일에는 예약 수정 또는 취소가 불가능합니다."}
      </div> */}

      <div className="mt-6 text-center">
        {isModify ? (
          <button
            className="workbutton bg-black text-white px-4 py-2 rounded font-semibold"
            onClick={updateSchedule}
            disabled={!isFormValid || !canModifyOrCancel}
          >
            수정하기
          </button>
        ) : (
          <button
            className="workbutton bg-black text-white px-4 py-2 rounded font-semibold"
            onClick={saveSchedule}
            disabled={!isFormValid}
          >
            {dict("work.guestservices.meetingroom.confirm")}
          </button>
        )}
      </div>

      {/* 모달들 */}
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
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useAuthStore } from "@/app/store/auth";
import Image from "next/image";
import dayjs from "dayjs";
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";
import CommonCalendar from "@/app/components/common/Calendar/index";
import LineBanner from "@/app/components/common/LineBanner/page";
import ReservationForm from "@/app/components/meetingroom/ReservationForm";
import Operating from "@/app/components/meetingroom/Operating";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import { Input, Modal, Select, Radio, DatePicker, TimePicker } from "antd";
import { parseJwt } from "@/app/lib/jwtUtils";
import { invalidateWorkPagesSWR } from "@/app/lib/swrUtils";
import icoClose from "@images/icon/ic_close.svg";
import icoNotice from "@images/icon/ic_notice.svg";
const { Option } = Select;
import selectArrow from "@images/icon/icon-24-black-arrow.svg";
import "./style.scss";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || {});

export default function MeetingRoom({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const { locale } = params;
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);
  const userInfo = useAuthStore((state) => state.userInfo);
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalModify, setIsModalModify] = useState(false);
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);

  const [scheduleForm, setScheduleForm] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailModalContent, setDetailModalContent] = useState(null);
  const [detailRoom, setDetailRoom] = useState(null);
  const [detailId, setDetailId] = useState(null);

  const [selectedLocation, setSelectedLocation] = useState("");
  const [locationList, setLocationList] = useState([]);
  const [roomListByLocation, setRoomListByLocation] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [scheduleList, setScheduleList] = useState([]);

  const shouldFetchRoomList = hasHydrated && accessToken;
  const shouldFetchRoomDetail = hasHydrated && accessToken && selectedRoom;

  const { data: meetingRoom } = useSWR(
    shouldFetchRoomList ? `/api/v1/meeting/room-list?isVip=N` : null,
    fetcher,
  );
  const { data: roomList, mutate: mutateRoomList } = useSWR(
    shouldFetchRoomDetail
      ? `/api/v1/meeting?roomId=${selectedRoom}&isVip=N&lang=${currentLocale}`
      : null,
    fetcher,
  );

  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0104?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  const mutateRoomDetail = async () => {
    const res = await _axios.post("/api/v1/meeting/detail", {
      id: detailId?.resource?.id,
      resveDate: detailId?.resource?.resveDate,
      companyId: detailId?.resource?.companyId,
      roomId: detailId?.resource?.roomId,
    });
    if (res.data.success) {
      setDetailModalContent(res.data.data);
      const res2 = await _axios.get(
        `/api/v1/meeting/room-info?roomId=${selectedRoom}`,
      );
      if (res2.data.success) {
        setDetailRoom(res2.data.data);
      }
    }
  };

  const logout = () => {
    try {
      removeAccessToken();
      setUser(null);
      sessionStorage.removeItem("authPageScrolled");
      // 현재 페이지가 /work가 아닌 경우에만 리다이렉트
      if (window.location.pathname !== "/work") {
        alert(dict("work.executiveroom.accessDenied"));
        router.push("/work");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const deleteSchedule = async () => {
    const payload = {
      id: detailModalContent?.id, // 회의실 예약 id
      userId: user?.id, // 예약자 id값
      roomId: selectedRoom,
      paymentType:
        detailModalContent?.paymentType === "무료 예약" ? "free" : "paid",
      resveDate: detailModalContent?.resveDate,
    };

    try {
      const res = await _axios.post("/api/v1/meeting/cancel", payload, {});

      if (res.status === 200) {
        alert(res.data.message);
        setIsModalOpen(false);
        setDetailModalOpen(false);
        mutateRoomDetail();
      } else {
        alert(error?.response?.data.message);
      }
    } catch (error) {
      alert(error?.response?.data.message);
    } finally {
      mutateRoomList();
      mutateRoomDetail();
      // SWR 캐시 무효화하여 자동으로 데이터 재요청
      invalidateWorkPagesSWR();
    }
  };

  useEffect(() => {
    if (detailId?.resource?.id) mutateRoomDetail();
  }, [detailId]);

  useEffect(() => {
    // console.log(user, userInfo);
    if (!roomList) {
    }
    if (!roomList || !user || !userInfo) return;
    const mapped = roomList.map((item) => {
      const isOwner = item.companyId === userInfo.companyId;

      return {
        title: isOwner
          ? `${item.paymentType} ${item.resveStartTime} ~ ${item.resveEndTime} ${item.reserver}(${item.companyName})`
          : `${item.resveStartTime} ~ ${item.resveEndTime} 예약됨`,
        start: new Date(`${item.resveDate}T${item.resveStartTime}`),
        end: new Date(`${item.resveDate}T${item.resveEndTime}`),
        resource: item,
        isOwner,
      };
    });
    setScheduleList(mapped);
  }, [roomList, user, userInfo]);

  // 로그인 후 순차적으로 API 호출하는 함수
  const initializeDataAfterLogin = async () => {
    try {
      // 1. location-list 먼저 받기
      const locationRes = await _axios.get("/api/v1/meeting/location-list");
      const locationData = locationRes.data?.data || [];
      setLocationList(locationData);

      if (locationData.length > 0) {
        const firstLocation = locationData[0].code;
        setSelectedLocation(firstLocation);

        // 2. room-list 받기
        const roomRes = await _axios.get(
          `/api/v1/meeting/room-list?isVip=N&location=${firstLocation}`,
        );
        const roomData = roomRes.data?.data || [];
        setRoomListByLocation(roomData);

        if (roomData.length > 0) {
          const firstRoomId = roomData[0].id;
          setSelectedRoom(firstRoomId);

          // 3. meeting 데이터 받기
          const meetingRes = await _axios.get(
            `/api/v1/meeting?roomId=${firstRoomId}&isVip=N&lang=${currentLocale}`,
          );
          const meetingData = meetingRes.data?.data || [];
          // meeting 데이터는 SWR이 자동으로 처리하므로 여기서는 호출만 함
        }
      }
    } catch (error) {
      console.error("API 초기화 중 오류 발생:", error);
    }
  };

  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      const claims = parseJwt(accessToken);
      if (claims?.isReservation === "Y") {
        setUser(claims);
        // 로그인 후 API 순차 호출
        initializeDataAfterLogin();
        setTimeout(() => {
          const currentScrollY = window.scrollY;
          const targetScrollY = window.innerHeight;
          window.scrollTo({
            top: targetScrollY,
            behavior: "smooth",
          });
        }, 500); // 데이터 로딩 후 스크롤 실행
      } else {
        alert(dict("work.meetingroom.accessDenied"));
        router.push("/work");
      }
    }
  }, [hasHydrated, accessToken, router, currentLocale]);

  useEffect(() => {
    if (meetingRoom && meetingRoom.length > 0 && !selectedRoom) {
      setSelectedRoom(meetingRoom[0].id);
    }
  }, [meetingRoom]);

  useEffect(() => {
    if (!selectedLocation) return;
    _axios
      .get(`/api/v1/meeting/room-list?isVip=N&location=${selectedLocation}`)
      .then((res) => {
        const data = res.data?.data || [];
        setRoomListByLocation(data);
        if (data.length > 0) setSelectedRoom(data[0].id);
      });
  }, [selectedLocation]);

  const handleEventClick = (event) => {
    if (event.isOwner) {
      setDetailId(event);
      setDetailModalOpen(true);
    } else {
      // alert("해당 예약은 상세정보를 확인할 수 없습니다.");
    }
  };

  return (
    <div>
      <KeyVisualNoApi
        data={{
          mainImg: {
            src: "/images/guestservices/bg_work.png",
            alt: dict("work.guestservices.title"),
            title: dict("work.guestservices.title"),
            subtitle: <>{dict("work.guestservices.subtitle")}</>,
          },
        }}
      />

      <div className="wrap">
        <div className="w-full pt-[60px] xl:pt-[150px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
          <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
            {dict("work.guestservices.meetingroom.listTitle")}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
            {dict("work.guestservices.meetingroom.listSubTitle")}
          </p>
        </div>
        <div className="max-w-[1240px] px-5 lg:px-0 lg:mx-auto">
          <div className="flex justify-between items-center gap-4 mb-4 border border-themeLGrey py-4 px-5 lg:py-5 lg:px-8 mt-[52px]">
            <div className="flex flex-col lg:flex-row lg:gap-2 items-start lg:items-center flex-wrap">
              <span className="text-f14 lg:text-f18 font-medium flex-auto">
                {userInfo?.companyName}
              </span>
              <span className="text-f22 lg:text-f28 flex-auto">
                <span className="text-28 font-bold">{userInfo?.name}</span>
                {currentLocale === "ko" && "님"}
              </span>
            </div>
            <button
              onClick={() => {
                setIsModalModify(false);
                setScheduleForm({
                  roomId: selectedRoom,
                  companyId: userInfo.companyId ?? 119,
                  reserver: userInfo.name,
                  email: userInfo.email,
                  tel: userInfo.tel,
                  paymentType: "paid",
                  status: "gs0101",
                  resveDate: null,
                  resveStartTime: null,
                  resveEndTime: null,
                  content: null,
                  numberVisitors: null,
                  note: null,
                  realUser: null,
                });
                setIsModalOpen(true);
              }}
              className="txt button-basic group !min-w-0 bg-themeBlack group-hover:text-themeWhite text-white lg:px-4 lg:py-2 px-3 py-2 rounded lg:text-f14 text-f12 font-semibold"
            >
              <span className="txt text-themeWhite group-hover:!text-themeBlack !font-semibold">
                {dict("work.meetingroom.reserveButton")}
              </span>
            </button>
          </div>

          <div className="relative overflow-hidden bg-white">
            <div>
              <div className="flex gap-[8px] absolute left-0 top-[42px] lg:top-[24px] w-full lg:w-auto justify-center lg:justify-start">
                <Select
                  value={selectedLocation}
                  onChange={(value) => setSelectedLocation(value)}
                  label={dict("work.guestservices.meetingroom.select")}
                  placeholder={dict("work.meetingroom.officeSelect")}
                  className="w-[100px] meetselect"
                  style={{ width: 95 }}
                >
                  {locationList.map((loc) => (
                    <Option
                      key={loc.code}
                      value={loc.code}
                      className="meetoption"
                    >
                      {loc.location}
                    </Option>
                  ))}
                </Select>
                <Select
                  value={selectedRoom ? String(selectedRoom) : ""}
                  onChange={(value) => setSelectedRoom(Number(value))}
                  label={dict("work.guestservices.meetingroom.select")}
                  placeholder={dict("work.meetingroom.roomSelect")}
                  className="w-[120px] meetselect"
                  style={{ width: 180 }}
                >
                  {roomListByLocation.map((room) => (
                    <Option
                      key={room.id}
                      value={String(room.id)}
                      className="meetoption"
                    >
                      {room.roomName}
                    </Option>
                  ))}
                </Select>
              </div>

              <div className="absolute flex top-[80px] lg:top-[10px] left-0 lg:left-auto lg:right-0 gap-[16px] lg:gap-[20px] items-center justify-center">
                <div className="flex items-center gap-[4px] text-[#666] font-semibold text-f12 lg:text-f14">
                  <span className="inline-block w-[16px] h-[16px] bg-[#BF754D]">
                    {" "}
                  </span>{" "}
                  {dict("work.meetingroom.legend.tentative")}
                </div>
                <div className="flex items-center gap-[4px] text-[#666] font-semibold text-f12 lg:text-f14">
                  <span className="inline-block w-[16px] h-[16px] bg-[#798CB1]">
                    {" "}
                  </span>{" "}
                  {dict("work.meetingroom.legend.confirmed")}
                </div>
              </div>

              <div
                className="absolute flex top-[80px] lg:top-[38px] right-0 cursor-pointer gap-[4px] items-center text-[#666] font-medium text-f12 lg:text-f14"
                onClick={() => {
                  setNoticeModalOpen(true);
                }}
              >
                {dict("work.meetingroom.rules")}
                <Image
                  src={icoNotice}
                  width={18}
                  height={18}
                  alt="notice"
                  className="lg:w-18 lg:h-18"
                />
              </div>
            </div>

            <CommonCalendar
              events={scheduleList}
              onSelectEvent={handleEventClick}
              onCreateReservation={(dateStr) => {
                const today = dayjs().startOf("day");
                const selected = dayjs(dateStr).startOf("day");
                if (selected.isSame(today)) {
                  alert(dict("work.meetingroom.sameDayReservation"));
                  return; // 모달은 열지 않음(EAST: 02-6444-7510 / WEST: 02-6444-7512)
                }
                // 내일 이후 예약 가능
                setIsModalModify(false);
                setScheduleForm({
                  roomId: selectedRoom,
                  companyId: userInfo.companyId ?? 119,
                  reserver: userInfo.name,
                  email: userInfo.email,
                  tel: userInfo.tel,
                  paymentType: "paid",
                  status: "gs0101",
                  resveDate: dateStr,
                  resveStartTime: null,
                  resveEndTime: null,
                  content: null,
                  numberVisitors: null,
                  note: null,
                  realUser: null,
                });
                setIsModalOpen(true);
              }}
            />
          </div>
        </div>
      </div>

      <Modal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        centered
        title={
          <h2 className="mb-[24px] lg:mb-[40px] text-f24 font-bold text-themeBlack mt-[20px] ml-[-4px] lg:ml-[16px]">
            {isModalModify
              ? dict("work.forms.meetingroomForm.modifyTitle")
              : dict("work.forms.meetingroomForm.title")}
          </h2>
        }
        closeIcon={
          <Image
            src={icoClose}
            width={40}
            height={40}
            alt="close"
            className="lg:w-10 lg:h-10"
            onClick={() => {
              setIsModalOpen(false);
            }}
          />
        }
        width={{
          xs: "90%",
          sm: "80%",
          md: "70%",
          lg: "800px",
          xl: "50%",
          xxl: "40%",
        }}
      >
        <ReservationForm
          isModify={isModalModify}
          formData={scheduleForm}
          setFormData={setScheduleForm}
          onClose={() => {
            setIsModalOpen(false);
            mutateRoomList();
            mutateRoomDetail();
            // SWR 캐시 무효화하여 자동으로 데이터 재요청
            invalidateWorkPagesSWR();
          }}
          logout={() => logout()}
          userInfo={userInfo}
          dict={dict}
          selectedRoom={selectedRoom}
          setSelectedRoom={setSelectedRoom}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          locationList={locationList}
          roomListByLocation={roomListByLocation}
          meetingRoom={meetingRoom}
        />
      </Modal>

      <Modal
        closable={{ "aria-label": "" }}
        open={noticeModalOpen}
        centered
        title={
          <h2 className="mb-[24px] lg:mb-[40px] text-f24 font-bold text-themeBlack mt-[20px] ml-[-4px] lg:ml-[16px]">
            {dict("work.meetingroom.rules")}
          </h2>
        }
        footer={null}
        closeIcon={
          <Image
            src={icoClose}
            width={40}
            height={40}
            alt="close"
            className="lg:w-10 lg:h-10"
            onClick={() => {
              setNoticeModalOpen(false);
            }}
          />
        }
        width={{
          xs: "90%",
          sm: "80%",
          md: "800px",
          lg: "800px",
          xl: "800px",
          xxl: "800px",
        }}
      >
        <Operating />
      </Modal>

      {/* 예약 상세 모달 */}
      <Modal
        closable={{ "aria-label": "" }}
        open={detailModalOpen}
        centered
        title={
          <div className="flex flex-col gap-2.5 justify-start items-start mb-[24px] lg:mb-[40px]">
            <h2 className="text-f24 font-bold text-themeBlack mt-[20px] ml-[-4px] lg:ml-[14px]">
              {dict("work.meetingroom.reservationInfo")}
            </h2>
            <h4 className="text-themeGray82 mt-[4px] ml-[-4px] lg:ml-[14px]">
              {dict("work.meetingroom.reservationNotice")}
            </h4>
          </div>
        }
        footer={null}
        closeIcon={
          <Image
            src={icoClose}
            width={40}
            height={40}
            alt="close"
            className="lg:w-10 lg:h-10"
            onClick={() => {
              setDetailModalOpen(false);
            }}
          />
        }
        width={{
          xs: "90%",
          sm: "80%",
          md: "800px",
          lg: "800px",
          xl: "800px",
          xxl: "800px",
        }}
      >
        {detailModalContent && (
          <div className="px-[-4px] lg:px-[14px] pb-[20px]">
            <table className="w-full border-collapse hidden lg:block">
              <tbody>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.meetingName")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.content}
                  </td>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.reservationType")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.paymentType}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.meetingRoom")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.roomName}{" "}
                    {detailModalContent?.location}
                  </td>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.realUser")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.realUser}{" "}
                    {detailModalContent?.companyName}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.realUserPhone")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.realUserTel || "-"}
                  </td>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.realUserEmail")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.realUserEmail || "-"}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.reservationDateTime")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.resveDate}{" "}
                    {detailModalContent?.resveStartTime} ~{" "}
                    {detailModalContent?.resveEndTime}
                  </td>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.attendees")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.numberVisitors}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.reservationStatus")}
                  </th>
                  <td
                    className={`border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16 ${detailModalContent?.status === "가예약" ? "text-[#CC0000]" : "text-[#0060CC]"}`}
                  >
                    {detailModalContent?.status}
                  </td>
                </tr>
              </tbody>
            </table>

            <table className="w-ull fborder-collapse lg:hidden block">
              <tbody>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.meetingName")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.content}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.reservationType")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.paymentType}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.meetingRoom")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.roomName}{" "}
                    {detailModalContent?.location}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.realUser")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.realUser}{" "}
                    {detailModalContent?.companyName}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.realUserPhone")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.realUserTel || "-"}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.realUserEmail")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.realUserEmail || "-"}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.reservationDateTime")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.resveDate}{" "}
                    {detailModalContent?.resveStartTime} ~{" "}
                    {detailModalContent?.resveEndTime}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.attendees")}
                  </th>
                  <td className="border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {detailModalContent?.numberVisitors}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[20%] font-medium bg-[#e6e2e180] text-left py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16">
                    {dict("work.meetingroom.table.reservationStatus")}
                  </th>
                  <td
                    className={`border border-themeGrayCC text-themeGray66 w-[30%] py-[10px] px-[12px] lg:py-[12px] lg:px-[16px] text-f14 lg:text-f16 ${detailModalContent?.status === "가예약" ? "text-[#CC0000]" : "text-[#0060CC]"}`}
                  >
                    {detailModalContent?.status}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="mt-[20px] bg-[#e6e2e180] py-[20px] px-[12px] lg:px-[20px]">
              <p className="font-semibold">
                · {dict("work.meetingroom.roomInfo.title")} -{" "}
                {detailModalContent?.location} {detailModalContent?.roomName}
              </p>
              <div className="flex w-full flex-col lg:flex-row mt-[8px] gap-[20px]">
                <table className="w-full border-collapse">
                  <tbody>
                    {/* <tr>
                      <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">
                        호실
                      </th>
                      <td className="border border-themeGrayCC w-[60%] text-f12 text-themeGray66 text-left py-[8px] px-[10px]">
                        {detailRoom?.roomNumber}
                      </td>
                    </tr> */}
                    <tr>
                      <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">
                        {dict("work.meetingroom.roomInfo.location")}
                      </th>
                      <td className="border border-themeGrayCC w-[60%] text-f12 text-themeGray66 text-left py-[8px] px-[10px]">
                        {detailRoom?.location}
                      </td>
                    </tr>
                    <tr>
                      <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">
                        {dict("work.meetingroom.roomInfo.maxCapacity")}
                      </th>
                      <td className="border border-themeGrayCC w-[60%] text-f12 text-themeGray66 text-left py-[8px] px-[10px]">
                        {detailModalContent?.roomName === "Meeting Room 2" ? "14명 (최대 " + detailRoom?.capacity + "명까지)" : detailRoom?.capacity + "명"}
                      </td>
                    </tr>
                    <tr>
                      <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">
                        {dict("work.meetingroom.roomInfo.operatingHours")}
                      </th>
                      <td className="border border-themeGrayCC w-[60%] text-f12 text-themeGray66 text-left py-[8px] px-[10px]">
                        {detailRoom?.startTime} ~ {detailRoom?.endTime}{" "}
                      </td>
                    </tr>
                    <tr>
                      <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">
                        {dict("work.meetingroom.roomInfo.paidReservationCost")}
                      </th>
                      <td className="border border-themeGrayCC w-[60%] text-f12 text-themeGray66 text-left py-[8px] px-[10px]">
                        Meeting Room 1 - 시간 당 200,000원(Vat 별도)
                        <br />
                        Meeting Room 2 - 시간 당 100,000원(Vat 별도)
                      </td>
                    </tr>
                    <tr>
                      <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">
                        {dict(
                          "work.meetingroom.roomInfo.freeReservationDeduction",
                        )}
                      </th>
                      <td className="border border-themeGrayCC w-[60%] text-f12 text-themeGray66 text-left py-[8px] px-[10px]">
                        Meeting Room 1 - 1시간 사용 당 무료 시간 2시간 차감
                        <br />
                        Meeting Room 2 - 1시간 사용 당 무료 시간 1시간 차감
                      </td>
                    </tr>
                    <tr>
                      <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">
                        {dict("work.meetingroom.roomInfo.cancellationPolicy")}
                      </th>
                      <td className="border border-themeGrayCC w-[60%] text-f12 text-themeGray66 text-left py-[8px] px-[10px]">
                        무료예약 : 1 영업일전까지 무료 취소 / 이용 당일 취소 및
                        변경 불가
                        <br />
                        유료예약 : 3 영업일전까지 무료 취소 / 3 영업일 이내 변경
                        또는 취소시 수수료 20% / 이용 당일 변경 시 수수료 20% ,
                        취소 시 수수료 100%
                      </td>
                    </tr>
                    <tr>
                      <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">
                        {dict("work.meetingroom.roomInfo.notes")}
                      </th>
                      <td className="border border-themeGrayCC w-[60%] text-f12 text-themeGray66 text-left py-[8px] px-[10px]">
                        1시간 단위로 예약 가능
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div className="w-full">
                  <Image
                    src={
                      detailRoom?.imgPath ||
                      "/images/guestservices/img_office.png"
                    }
                    alt="search_black"
                    priority
                    className="w-full lg:w-[330px]"
                    width={330}
                    height={222}
                  />
                </div>
              </div>
            </div>

            <div className="mt-[24px] lg:mt-[40px] flex gap-[20px] justify-center">
              {detailModalContent?.status !== "예약 확정" &&
                (() => {
                  // 날짜 비교 로직 추가
                  const today = dayjs().startOf("day");
                  const reservationDate = dayjs(
                    detailModalContent?.resveDate,
                  ).startOf("day");
                  const daysDiff = reservationDate.diff(today, "day");

                  // 유료예약일 경우 3일 전까지만, 무료예약일 경우 당일이 아닌 경우에만 버튼 표시
                  const isFreeReservation =
                    detailModalContent?.paymentType === "무료 예약";
                  const isPaidReservation =
                    detailModalContent?.paymentType === "유료 예약";

                  const canModifyOrCancel = isFreeReservation
                    ? daysDiff > 0 // 무료예약: 당일이 아닌 경우
                    : isPaidReservation
                      ? daysDiff >= 3 // 유료예약: 3일 전까지만
                      : false;

                  return canModifyOrCancel ? (
                    <>
                      <button
                        className="mt-[8px] inline-block bg-themeBlack text-white border-none font-bold h-[30px] p-[6px_12px] border rounded border-themeBlack box-border
                      text-f12 lg:h-[37px] lg:p-[8px_16px] lg:text-f14"
                        onClick={() => {
                          const userConfirmed = confirm(
                            dict("work.meetingroom.buttons.modifyConfirm"),
                          );
                          if (userConfirmed) {
                            setDetailModalOpen(false);
                            setScheduleForm({
                              id: detailModalContent?.id,
                              userId: user?.id || null,
                              roomId: selectedRoom || 1,
                              companyId: userInfo?.companyId || null,
                              paymentType:
                                detailModalContent?.paymentType === "무료 예약"
                                  ? "free"
                                  : "paid",
                              content: detailModalContent?.content || null,
                              resveDate: detailModalContent?.resveDate || null,
                              resveStartTime:
                                detailModalContent?.resveStartTime?.length === 5
                                  ? detailModalContent.resveStartTime + ":00"
                                  : detailModalContent?.resveStartTime,
                              resveEndTime:
                                detailModalContent?.resveEndTime?.length === 5
                                  ? detailModalContent.resveEndTime + ":00"
                                  : detailModalContent?.resveEndTime,
                              email: userInfo?.email || null,
                              reserver: userInfo?.name || null,
                              tel: userInfo?.tel || null,
                              status:
                                detailModalContent?.status === "가예약"
                                  ? "gs0101"
                                  : "gs0101",
                              note: detailModalContent?.note || null,
                              numberVisitors:
                                detailModalContent?.numberVisitors || null,
                              realUser: detailModalContent?.realUser || null,
                              realUserEmail:
                                detailModalContent?.realUserEmail || null,
                              realUserTel:
                                detailModalContent?.realUserTel || null,
                            });
                            setIsModalModify(true);
                            setIsModalOpen(true);
                            mutateRoomList();
                            //console.log("수정될 내용", scheduleForm);
                          }
                        }}
                      >
                        {dict("work.meetingroom.buttons.modify")}
                      </button>

                      <button
                        className="mt-[8px] inline-block bg-themeBlack text-white border-none font-bold h-[30px] p-[6px_12px] border rounded border-themeBlack box-border
                      text-f12 lg:h-[37px] lg:p-[8px_16px] lg:text-f14"
                        onClick={() => {
                          const userConfirmed = confirm(
                            dict("work.meetingroom.buttons.cancelConfirm"),
                          );
                          if (userConfirmed) {
                            deleteSchedule();
                          }
                        }}
                      >
                        {dict("work.meetingroom.buttons.cancel")}
                      </button>
                    </>
                  ) : null;
                })()}
            </div>
          </div>
        )}
      </Modal>

      <div className="mt-20">
        <LineBanner data={banner} />
      </div>
    </div>
  );
}

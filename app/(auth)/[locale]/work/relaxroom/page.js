"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import { parseJwt } from "@/app/lib/jwtUtils";
import { Modal, Select } from "antd";
import RelaxroomForm from "@/app/components/relaxroom/RelaxroomForm";
import Operating3 from "@/app/components/relaxroom/Operating3";
import icoClose from "@images/icon/ic_close.svg";
import icoNotice from "@images/icon/ic_notice.svg";
import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
dayjs.extend(isSameOrBefore);
const { Option } = Select;
import "./style.scss";
import selectArrow from "@images/icon/icon-24-black-arrow.svg";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || {});

export default function RelaxRoom({ params }) {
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
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [scheduleForm, setScheduleForm] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD"),
  );
  const [detailData, setDetailData] = useState(null);

  const canFetchRoomList = hasHydrated && accessToken;
  const canFetchRoomDetails = hasHydrated && accessToken && selectedRoom;

  const { data: relaxRoom } = useSWR(
    canFetchRoomList
      ? `/api/v1/sleep/reserve/room-list?lang=${currentLocale}`
      : null,
    fetcher,
  );

  const { data: roomInfoList } = useSWR(
    canFetchRoomDetails
      ? `/api/v1/sleep/reserve/room-info-list?roomId=${selectedRoom}`
      : null,
    fetcher,
  );
  const { data: roomCount, mutate: mutateRoomCount } = useSWR(
    canFetchRoomDetails
      ? `/api/v1/sleep/reserve/count?roomId=${selectedRoom}&reserveDt=${selectedDate}`
      : null,
    fetcher,
  );

  const { data: roomSimple, mutate: mutateRoomSimple } = useSWR(
    canFetchRoomDetails
      ? `/api/v1/sleep/reserve/simple?roomId=${selectedRoom}&reserveDt=${selectedDate}`
      : null,
    fetcher,
  );

  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0104?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  const logout = () => {
    try {
      removeAccessToken();
      setUser(null);
      router.push("/work");
    } catch (error) {
      console.error(error);
    }
  };

  // 예약 관련 작업 후 슬롯 리스트 갱신
  const refreshSlotData = async () => {
    try {
      await Promise.all([mutateRoomCount(), mutateRoomSimple()]);
    } catch (error) {
      console.error("데이터 갱신 중 오류:", error);
    }
  };

  const deleteSchedule = async () => {
    try {
      const res = await _axios.get(
        `/api/v1/sleep/reserve/delete?id=${detailData.id}`,
      );
      if (res.status === 200) {
        alert(res.data.message);
        setDetailModalOpen(false);
      } else {
        //console.log("res2 : ", res.data.message);
        alert(res.data?.message || "예약 취소 실패");
      }
    } catch (error) {
      if ([401, 403].includes(error?.response?.status)) logout();
    }
  };

  useEffect(() => {
    // console.log(user, userInfo);
    if (user?.roles?.includes("OFFICE_SECRETARY_ADMIN")) {
      alert(dict("work.executiveroom.accessDenied"));
      router.push("/work");
    }
  }, [user, userInfo]);

  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      const claims = parseJwt(accessToken);
      if (
        claims?.isReservation === "Y" ||
        !user?.roll?.includes("OFFICE_SECRETARY_ADMIN")
      ) {
        setUser(claims);
        setTimeout(() => {
          const currentScrollY = window.scrollY;
          const targetScrollY = currentScrollY + window.innerHeight;
          window.scrollTo({
            top: targetScrollY,
            behavior: "smooth",
          });
        }, 500); // 데이터 로딩 후 스크롤 실행
      } else {
        alert(dict("work.relaxroom.accessDenied"));
        router.push("/work");
      }
    }
  }, [hasHydrated, accessToken]);

  useEffect(() => {
    if (relaxRoom && relaxRoom.length > 0 && !selectedRoom) {
      setSelectedRoom(relaxRoom[0].id);
    }
  }, [relaxRoom, selectedRoom, user, userInfo]);

  // 항상 당일로 selectedDate 고정
  useEffect(() => {
    const today = dayjs().format("YYYY-MM-DD");
    if (selectedDate !== today) {
      setSelectedDate(today);
    }
  }, [selectedDate]);

  const openDetailModal = async (time) => {
    try {
      const res = await _axios.get(
        `/api/v1/sleep/reserve/simple?roomId=${selectedRoom}&reserveDt=${selectedDate}`,
      );

      //console.log(selectedRoom, selectedDate, res?.data?.data);
      if (res.status === 200 && res?.data?.data?.id) {
        const slotData = (
          await _axios.get(
            `/api/v1/sleep/reserve/detail?lang=${currentLocale}&id=${res?.data?.data?.id}`,
          )
        ).data.data;
        setDetailData(slotData);
        setDetailModalOpen(true);
      } else {
        // alert(res.data.message);
      }
    } catch (e) {
      console.error(e);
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
            {dict("work.guestservices.relaxroom.listTitle")}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
            {dict("work.guestservices.relaxroom.listSubTitle")}
          </p>
        </div>

        <div className="max-w-[1240px] px-5 lg:mx-auto">
          <div className="flex justify-between items-center gap-4 mb-4 border border-themeLGrey py-4 px-5 lg:py-5 lg:px-8 mt-[52px]">
            <div className="flex lg:gap-2 items-center flex-wrap">
              <span className="text-f14 lg:text-f18 font-medium flex-auto lg:w-fit w-full">
                {userInfo?.companyName}
              </span>
              <span className="text-f22 lg:text-f28 flex-auto lg:w-fit w-full">
                <span className="text-28 font-bold">{userInfo?.name}</span>님
              </span>
            </div>
            <button
              onClick={() => {
                // 07:00 이전에는 예약 불가
                const now = dayjs();
                const today7AM = dayjs().hour(7).minute(0).second(0);
                if (now.isBefore(today7AM)) {
                  alert("매일 오전 07:00부터 예약이 가능합니다.");
                  return;
                }

                const firstRoomInfo = roomInfoList?.[0];
                if (!firstRoomInfo) return;
                setIsModalModify(false);
                setScheduleForm({
                  roomInfoId: firstRoomInfo?.roomInfoId,
                  reserveDt: dayjs().format("YYYY-MM-DD"), // 항상 당일로 설정
                  reserveTime: null,
                  tel: userInfo?.tel || "",
                  roomId: selectedRoom,
                });
                setIsModalOpen(true);
              }}
              className="button-basic !min-w-0 group bg-themeBlack hover:bg-themeWhite"
            >
              <span className="txt text-themeWhite group-hover:text-themeBlack !font-semibold">
                {dict("work.relaxroom.reserveButton")}
              </span>
            </button>
          </div>

          <div className="relative overflow-hidden bg-white space-y-4 min-h-[50vh]">
            <div className="absolute flex top-[70px] lg:top-[45px] lg:left-0">
              <Select
                placeholder={dict("work.relaxroom.roomSelect")}
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e)}
                className="custom-select-small w-[180px] lg:w-[240px]"
                suffixIcon={
                  <Image
                    width={24}
                    height={24}
                    alt={"icon"}
                    src={selectArrow}
                    className=""
                  />
                }
              >
                {relaxRoom?.map((room) => (
                  <Option key={room.id} value={room.id} className="meetoption">
                    {room.location} {room.name}
                  </Option>
                ))}
              </Select>
            </div>

            <div
              className="absolute flex top-[70px] lg:top-[55px] right-0 cursor-pointer gap-[4px] items-center text-[#666] font-medium text-f12 lg:text-f14 !mt-0"
              onClick={() => setNoticeModalOpen(true)}
            >
              {dict("work.relaxroom.rules")}
              <Image
                src={icoNotice}
                width={18}
                height={18}
                alt="notice"
                className="lg:w-[18px] lg:h-[18px] w-[14px] h-[14px]"
              />
            </div>

            <div className="flex justify-center items-center gap-2 lg:pt-10 pt-6 !mt-0 lg:!mb-0 !mb-[40px]">
              <span className="text-f24 font-bold text-themeBlack">
                {dayjs().format("YYYY년 MM월 DD일")}
              </span>
            </div>

            {/* 07:00 이전 안내 메시지 */}
            {/* {dayjs().isBefore(dayjs().hour(7).minute(0).second(0)) && (
              <div className="text-center mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-orange-600 font-medium">
                  매일 오전 07:00부터 예약이 가능합니다.
                </p>
              </div>
            )} */}

            {roomInfoList?.length > 0 ? (
              <ul className="grid grid-cols-2 lg:grid-cols-3 gap-5 lg:mt-[20px]">
                {(() => {
                  // 각 조건 체크 및 디버깅
                  if (!roomInfoList) {
                    return (
                      <div className="col-span-full text-center py-8">
                        룸 정보 목록을 불러오는 중...
                      </div>
                    );
                  }

                  if (!relaxRoom) {
                    return (
                      <div className="col-span-full text-center py-8">
                        룸 목록을 불러오는 중...
                      </div>
                    );
                  }

                  if (!Array.isArray(roomCount)) {
                    return (
                      <div className="col-span-full text-center py-8">
                        예약 현황을 불러오는 중...
                      </div>
                    );
                  }

                  // 모든 조건이 충족된 경우 슬롯 생성 진행
                  const room = relaxRoom.find((r) => r.id === selectedRoom);

                  // room이 없는 경우 에러 방지
                  if (!room || !room.startTime || !room.endTime) {
                    return (
                      <div className="col-span-full text-center py-8">
                        룸 정보를 찾을 수 없습니다.
                      </div>
                    );
                  }

                  const start = dayjs(`${selectedDate} ${room.startTime}`);
                  const end = dayjs(`${selectedDate} ${room.endTime}`);

                  // 시간 파싱 검증
                  if (!start.isValid() || !end.isValid()) {
                    return (
                      <div className="col-span-full text-center py-8">
                        시간 형식이 올바르지 않습니다.
                      </div>
                    );
                  }

                  const slots = [];

                  let current = start.clone(); // clone으로 복사본 생성
                  let slotCount = 0;

                  // while 루프 조건 개선
                  while (
                    current.clone().add(50, "minute").isSameOrBefore(end)
                  ) {
                    slotCount++;
                    const timeStr = current.format("HH:mm");

                    const cntObj = roomCount.find(
                      (c) => c.reserveTime && c.reserveTime.startsWith(timeStr),
                    ) || { reserveCount: 0 };
                    const remaining = room.roomCount - cntObj.reserveCount;
                    const isReserved = cntObj.reserveCount > 0;

                    const slotStartTime = dayjs(`${selectedDate} ${timeStr}`);
                    const now = dayjs();
                    const isToday =
                      selectedDate === dayjs().format("YYYY-MM-DD");

                    // 매일 07:00 이전에는 예약 비활성화
                    const today7AM = dayjs().hour(7).minute(0).second(0);
                    const isBeforeActivation = now.isBefore(today7AM);

                    const isBeforeLimit =
                      isToday &&
                      (slotStartTime.isBefore(now.add(0, "minute")) ||
                        isBeforeActivation);

                    // 나의 예약 정보 확인 (roomSimple에서 해당 시간대의 예약이 있는지 확인)
                    let myReservation = false;
                    let reservedName = null;

                    if (roomSimple) {
                      // roomSimple이 배열인 경우 처리
                      const reservationData = Array.isArray(roomSimple)
                        ? roomSimple.find(
                            (item) =>
                              item.reserveTime &&
                              (item.reserveTime.startsWith(timeStr) ||
                                item.reserveTime.substring(0, 5) === timeStr),
                          )
                        : roomSimple;

                      if (reservationData && reservationData.reserveTime) {
                        myReservation =
                          reservationData.reserveTime.startsWith(timeStr) ||
                          reservationData.reserveTime.substring(0, 5) ===
                            timeStr;

                        if (myReservation) {
                          reservedName =
                            reservationData.roomName ||
                            reservationData.roomNumberName ||
                            reservationData.roomNm ||
                            reservationData.roomNumber;
                        }
                      }
                    }

                    slots.push(
                      <li key={timeStr} className={`border relative`}>
                        {reservedName && reservedName.trim() && (
                          <div className="absolute top-2 left-2 bg-black text-white px-2 py-1 text-xs z-10">
                            {reservedName} 예약 완료
                          </div>
                        )}

                        <div
                          className={`lg:py-10 lg:px-5 pt-7 px-3 pb-6 text-center ${isBeforeLimit || remaining === 0 ? "opacity-20" : ""}`}
                        >
                          <div className="text-f16 lg:text-f22 font-semibold">
                            {timeStr} ~ {current.add(50, "m").format("HH:mm")}
                          </div>
                          <div className="text-f12 lg:text-f18 font-medium text-themeGray82 mt-[2px] lg:mt-1">
                            잔여 Relax Room 수 : {remaining}
                          </div>
                        </div>

                        {(isBeforeLimit && !myReservation) ||
                        remaining === 0 ? (
                          <div className="border-t text-center py-2">
                            <div
                              className={`text-f12 lg:text-f14 text-themeGray66 font-medium opacity-20`}
                            >
                              {isBeforeActivation
                                ? "예약 시간 전"
                                : "예약 마감"}
                            </div>
                          </div>
                        ) : myReservation ? (
                          <>
                            <div
                              className={`border-t text-center py-2 cursor-pointer bg-[#E6E2E1] bg-opacity-30`}
                              onClick={() => openDetailModal(timeStr)}
                            >
                              <span
                                className={`underline ${isBeforeLimit ? "opacity-30" : ""}`}
                              >
                                예약 정보 확인
                              </span>
                            </div>
                          </>
                        ) : (
                          <div
                            className="border-t text-center py-1 lg:py-2.5  text-f12 text-themeGray66 lg:text-f14 cursor-pointer"
                            onClick={() => {
                              // 07:00 이전에는 예약 불가
                              const now = dayjs();
                              const today7AM = dayjs()
                                .hour(7)
                                .minute(0)
                                .second(0);
                              if (now.isBefore(today7AM)) {
                                alert("매일 오전 07:00부터 예약이 가능합니다.");
                                return;
                              }

                              setScheduleForm({
                                roomInfoId: roomInfoList[0]?.roomInfoId,
                                reserveDt: dayjs().format("YYYY-MM-DD"), // 항상 당일로 설정
                                reserveTime: timeStr,
                                tel: userInfo?.tel || "",
                                roomId: selectedRoom,
                              });
                              setIsModalModify(false);
                              setIsModalOpen(true);
                            }}
                          >
                            예약 가능
                          </div>
                        )}
                      </li>,
                    );

                    current = current.add(1, "hour"); // clone 방식으로 변경
                  }

                  // 슬롯이 생성되지 않은 경우 처리
                  if (slots.length === 0) {
                    return (
                      <div className="col-span-full text-center py-8">
                        <p>해당 시간대에 예약 가능한 슬롯이 없습니다.</p>
                        <p className="text-sm text-gray-500 mt-2">
                          운영시간: {room.startTime} ~ {room.endTime}
                        </p>
                      </div>
                    );
                  }

                  return slots;
                })()}
              </ul>
            ) : (
              <div className="h-[400px] flex items-center justify-center mt-[40px] border border-[#E6E2E1]">
                {"예약 가능한 Room이 없습니다."}
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        centered
        title={
          <h2 className="mb-[4px] lg:mb-[4px] text-f24 font-bold text-themeBlack mt-[20px] ml-[-4px] lg:ml-[16px]">
            {isModalModify
              ? dict("work.forms.relaxroomForm.modifyTitle")
              : dict("work.forms.relaxroomForm.title")}
          </h2>
        }
        closeIcon={
          <Image
            src={icoClose}
            width={40}
            height={40}
            alt="close"
            onClick={() => setIsModalOpen(false)}
          />
        }
        width={800}
        className="relaxmodal"
      >
        <RelaxroomForm
          isModify={isModalModify}
          formData={scheduleForm}
          setFormData={setScheduleForm}
          onClose={() => {
            setIsModalOpen(false);
          }}
          logout={logout}
          userInfo={userInfo}
          dict={dict}
          selectedRoom={selectedRoom}
          meetingRoom={relaxRoom}
          refreshSlotData={refreshSlotData}
          selectedRoomInfo={relaxRoom?.find((room) => room.id === selectedRoom)}
          reservedTimes={roomCount}
          myReservedTime={roomSimple}
        />
      </Modal>

      {/* 예약 상세 모달 */}
      <Modal
        open={detailModalOpen}
        centered
        title={
          <div className="flex flex-col gap-2.5 justify-start items-start mb-[40px]">
            <h2 className="text-f24 font-bold text-themeBlack mt-[20px] ml-[14px]">
              {dict("work.relaxroom.reservationInfo")}
            </h2>
            <h4 className="text-themeGray82 mt-[4px] ml-[14px]">
              Relax Room 이용 20분 전부터는 예약 수정 또는 취소가 불가능합니다.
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
        className="relaxmodal"
      >
        {detailData && (
          <div className="px-[14px] pb-[20px]">
            <table className="w-full border-collapse">
              <tbody>
                <tr>
                  <th className="border border-themeGrayCC w-[25%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">
                    예약자
                  </th>
                  <td
                    colSpan={3}
                    className="border border-themeGrayCC w-[30%] py-[12px] px-[16px]"
                  >
                    {detailData.userName} ({detailData.companyName})
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[25%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">
                    Relax Room
                  </th>
                  <td className="border border-themeGrayCC w-[25%] py-[12px] px-[16px]">
                    {detailData.roomName} {detailData.location}
                  </td>
                  <th className="border border-themeGrayCC w-[25%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">
                    Relax Room 좌석
                  </th>
                  <td className="border border-themeGrayCC w-[25%] py-[12px] px-[16px]">
                    {detailData.roomNumberName}
                  </td>
                </tr>
                <tr>
                  <th className="border border-themeGrayCC w-[25%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">
                    예약시간
                  </th>
                  <td className="border border-themeGrayCC w-[25%] py-[12px] px-[16px]">
                    {detailData.reserveTime.slice(0, 5)} ~{" "}
                    {detailData.reserveTime.slice(0, 3)}50
                  </td>
                  <th className="border border-themeGrayCC w-[25%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">
                    전화번호
                  </th>
                  <td className="border border-themeGrayCC w-[25%] py-[12px] px-[16px]">
                    {detailData.phoneNumber}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="mt-6 text-center text-[#CC0000]">
              Relax Room 이용 시 본인 확인을 하고 있습니다. 사원증 또는 명함을
              꼭 지참해주세요.
            </div>

            {(() => {
              // 현재 시간과 예약 시간 비교
              const now = dayjs();
              const reserveDateTime = dayjs(
                `${detailData.reserveDt} ${detailData.reserveTime}`,
              );
              const isPastTime = now.isAfter(reserveDateTime);

              // 과거 시간이 아닐 때만 수정/취소 버튼 표시
              if (!isPastTime) {
                return (
                  <div className="mt-[40px] flex gap-[20px] justify-center">
                    <button
                      className="mt-[8px] inline-block bg-themeBlack text-white border-none font-bold h-[30px] p-[6px_12px] border rounded border-themeBlack box-border
                        text-f12 lg:h-[37px] lg:p-[8px_16px] lg:text-f14"
                      onClick={() => {
                        const userConfirmed =
                          confirm("선택한 예약을 수정하시겠습니까?");
                        if (userConfirmed) {
                          // roomNumberName을 기반으로 roomInfoId 찾기
                          const targetRoomInfo = roomInfoList?.find(
                            (info) =>
                              info.roomName === detailData.roomNumberName,
                          );

                          setIsModalModify(true);
                          setScheduleForm({
                            roomInfoId:
                              targetRoomInfo?.roomInfoId ||
                              detailData.roomInfoId,
                            reserveDt: detailData.reserveDt,
                            reserveTime: detailData.reserveTime.slice(0, 5), // HH:mm
                            tel: detailData.phoneNumber,
                            id: detailData.id, // optional: 수정에 필요하다면
                            roomId: detailData.roomId || selectedRoom, // 실제 예약된 roomId를 우선 사용
                          });
                          setIsModalOpen(true);
                          setDetailModalOpen(false);
                        }
                      }}
                    >
                      수정 하기
                    </button>

                    <button
                      className="mt-[8px] inline-block bg-themeBlack text-white border-none font-bold h-[30px] p-[6px_12px] border rounded border-themeBlack box-border
                        text-f12 lg:h-[37px] lg:p-[8px_16px] lg:text-f14"
                      onClick={() => {
                        const userConfirmed =
                          confirm("선택한 예약을 취소하시겠습니까?");
                        if (userConfirmed) {
                          deleteSchedule();
                        }
                      }}
                    >
                      예약 취소
                    </button>
                  </div>
                );
              }

              // 과거 시간인 경우 안내 메시지 표시
              return (
                <></>
                // <div className="mt-[40px] text-center">
                //   <p className="text-[#CC0000] font-medium">
                //     이용 시간이 지난 예약은 수정하거나 취소할 수 없습니다.
                //   </p>
                // </div>
              );
            })()}
          </div>
        )}
      </Modal>

      <Modal
        closable={{ "aria-label": "" }}
        open={noticeModalOpen}
        centered
        title={
          <h2 className="mb-[24px] lg:mb-[40px] text-f24 font-bold text-themeBlack mt-[20px] ml-[-4px] lg:ml-[16px]">
            {dict("work.relaxroom.rules")}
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
        <Operating3 />
      </Modal>

      <div className="mt-20">
        <LineBanner data={banner} />
      </div>
    </div>
  );
}

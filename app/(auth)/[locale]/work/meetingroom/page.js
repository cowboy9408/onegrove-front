"use client";

import React, { useState, useContext, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";
import CommonCalendar from "@/app/components/common/Calendar/index"; // 공통 캘린더 컴포넌트
import LineBanner from "@/app/components/common/LineBanner/page";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import { parseJwt } from "@/app/lib/jwtUtils";
import { Input, InputNumber, Modal, Select, Radio, DatePicker, TimePicker } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/ko";
import locale from "antd/es/date-picker/locale/ko_KR";
const { Option } = Select;
import icoClose from "@images/icon/ic_close.svg";

import "./style.scss";

const TIME_OPTIONS = Array.from({ length: 12 }, (_, i) => {
const hour = 9 + i; // 09 ~ 20
  return dayjs().hour(hour).minute(30).second(0);
});
const today = dayjs();
const nextMonthEnd = dayjs().add(1, "month").endOf("month");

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

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalModify, setIsModalModify] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailModalContent, setDetailModalContent] = useState({});
  const [detailRoom, setDetailRoom] = useState({});
  const [user, setUser] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(1);
  const [scheduleList, setScheduleList] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [roomDetail, setRoomDetail] = useState(null);
  const shouldFetch = hasHydrated && accessToken && selectedRoom;
  // console.log(userInfo, user);

  const [scheduleForm, setScheduleForm] = useState({
    roomId: 1,
    companyId: userInfo?.companyId || null,
    paymentType: "free",
    content: null,
    resveDate: null,
    resveStartTime: null,
    resveEndTime: null,
    email: userInfo?.email || null,
    reserver: userInfo?.name || null,
    tel: userInfo?.tel || null,
    status: "gs0101",
    note: null
  });

  const { data: meetingRoom, mutate: mutateMeetingRoom } = useSWR(
    shouldFetch ? `/api/v1/meeting/room-list?isVip=N` : null,
    fetcher,
  );

  const { data: roomList, mutate: mutateRoomList } = useSWR(
    shouldFetch ? `/api/v1/meeting?roomId=${selectedRoom}&isVip=N&lang=${currentLocale}` : null,
    fetcher
  );

  const mutateRoomDetail = async () => {
    try {
      const res = await _axios.post("/api/v1/meeting/detail", {
        id: detailId?.resource?.id,
        resveDate: detailId?.resource?.resveDate,
        companyId: detailId?.resource?.companyId,
        roomId: detailId?.resource?.roomId,
      });
      if (res.data.success) {
        console.log(res.data.data);
        setDetailModalContent(res.data.data);
        
        const res2 = await _axios.get(`/api/v1/meeting/room-info?roomId=${selectedRoom}`);
        if (res2.data.success) {
          setDetailRoom(res2.data.data);
        }
      }
      
    } catch (error) {
      if (error?.response?.status === 400) {
        setErrorMessage(error.response.data.message);
      } else {
        alert("Password change failed");
      }
    }
  };

  const handleStartTimeChange = (value) => {
    if (value) {
      const start = value.format("HH:mm:ss");
      const end = value.add(1, "hour").format("HH:mm:ss");

      setScheduleForm({
        ...scheduleForm,
        resveStartTime: start,
        resveEndTime: end,
      });
    }
  };

  const getInitialScheduleForm = () => ({
    roomId: 1,
    companyId: userInfo?.companyId || null,
    paymentType: "free",
    content: null,
    resveDate: null,
    resveStartTime: null,
    resveEndTime: null,
    email: userInfo?.email || null,
    reserver: userInfo?.name || null,
    tel: userInfo?.tel || null,
    status: "gs0101",
    note: null,
    numberVisitors: null
  });

  const handleDateClick = ({ start }) => {
    console.log(start);
  };

  const handleEventClick = (event) => {
    if (event.isOwner) {
      // setDetailModalContent(event);
      setDetailId(event);
      setDetailModalOpen(true);
    } else {
      alert("해당 예약은 상세정보를 확인할 수 없습니다.");
    }
  };

  useEffect(() => {
    if (detailId?.resource?.id) {
      console.log("test입니다", detailId);
      mutateRoomDetail();
    }
  }, [detailId]);

  useEffect(() => {
    if (detailModalContent) {
      console.log(detailModalContent);
      // setDetailModalContent(roomDetail);
    }
  }, [detailModalContent]);

  // 공통 하단 배너
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0104?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  const saveSchedule = async () => {
    try {
      const res = await _axios.post("/api/v1/meeting/insert", scheduleForm, {});
      console.log(res, res.status);

      if (res.status === 200) {
        alert(res.data.message);
        setIsModalOpen(false);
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
        // logout();
      }
    }
  };

  const updateSchedule = async () => {
    const payload = {
        id: detailModalContent?.id, // 회의실 예약 id
        userId: user?.id, // 예약자 id값
        roomId: selectedRoom,
        companyId: userInfo?.companyId,
        paymentType: scheduleForm?.paymentType,
        resveDate: scheduleForm?.resveDate,
        resveStartTime: scheduleForm?.resveStartTime,
        resveEndTime: scheduleForm?.resveEndTime,
        content: scheduleForm?.content,
        numberVisitors: scheduleForm?.numberVisitors
    }

    console.log("payload", payload)

    try {
      const res = await _axios.post("/api/v1/meeting/update", payload, {});
      console.log(res, res.status);

      if (res.status === 200) {
        alert(res.data.message);
        setIsModalOpen(false);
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
        // logout();
      }
    }
  };

  const deleteSchedule = async () => {
    const payload = {
        id: detailModalContent?.id, // 회의실 예약 id
        userId: user?.id, // 예약자 id값
        roomId: selectedRoom,
        paymentType: detailModalContent?.paymentType === "유료 예약" ? "paid" : "free",
        resveDate: detailModalContent?.resveDate
    }

    try {
      const res = await _axios.post("/api/v1/meeting/cancel", payload, {});
      console.log(res, res.status);

      if (res.status === 200) {
        alert(res.data.message);
        setIsModalOpen(false);
        setDetailModalOpen(false);
      } else {
        alert(error.response.data.message);
      }
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  const logout = () => {
    try {
      removeAccessToken();
      setUser(null);
    } catch (error) {
      console.error(error);
    }
  };

  const workData = {
    mainImg: {
      src: "/images/guestservices/bg_work.png",
      alt: dict("work.guestservices.title"),
      title: dict("work.guestservices.title"),
      subtitle: <>{dict("work.guestservices.subtitle")}</>,
    },
  };

  useEffect(() => {
    if (!hasHydrated) return;

    if (accessToken) {
      const claims = parseJwt(accessToken);

      if(claims?.isReservation === "Y") {
        setUser(claims);
      } else {
        alert("회의실 예약이 불가능한 계정입니다.")
        router.push(`/work`);
      }
      
      console.log(claims);
    }
    
  }, [hasHydrated, accessToken]);

  useEffect(() => {
    if (hasHydrated && accessToken && selectedRoom) {
      mutateRoomList(); // accessToken 이 활성화된 후 데이터 강제 fetch
      mutateMeetingRoom();
    }
  }, [hasHydrated, accessToken, selectedRoom]);

  useEffect(() => {
    if (!roomList || roomList.length === 0) return;

    const mapped = roomList.map((item) => {
      // console.log("check owner", item.companyId , userInfo?.companyId ,item.userId,user?.id)
      const isOwner = item.companyId === userInfo?.companyId && item.userId === user?.id;

      return {
        title: isOwner
          ? `${item.paymentType}예약 ${item.resveStartTime} ~ ${item.resveEndTime} ${item.reserver}(${item.companyName})`
          : `${item.resveStartTime} ~ ${item.resveEndTime} 예약됨`,
        start: new Date(`${item.resveDate}T${item.resveStartTime}`),
        end: new Date(`${item.resveDate}T${item.resveEndTime}`),
        resource: item,
        isOwner, // 사용자 일치 여부 추가
      };
    });

    setScheduleList(mapped);
  }, [roomList, user, userInfo]);

  useEffect(() => {
    if (scheduleForm) {
      console.log(scheduleForm);
    }
  }, [scheduleForm]);

  return (
    <div className="">
      <KeyVisualNoApi data={workData} />

      {meetingRoom ? (
        <div className="wrap">
          <div className="w-full pt-[60px] xl:pt-[150px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
            <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
              {dict("work.guestservices.meetingroom.listTitle")}
            </h3>
            <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
              {dict("work.guestservices.meetingroom.listSubTitle")}
            </p>
          </div>
          <div className="max-w-[1200px] mx-[20px] lg:mx-auto">
            <div className="flex justify-between items-center gap-4 mb-4 border border-themeLGrey py-[20px] px-[32px] mt-[52px]">
              <div className="text-f18 font-medium">
                {userInfo?.companyName}
                <span className="ml-[8px] text-f28"><span className="text-28 font-bold">{userInfo?.name}</span>님</span>
              </div>

              <button className="button-basic group hover:bg-themeWhite bg-themeBlack !min-w-0"
                onClick={() => {
                  setScheduleForm(getInitialScheduleForm()); // 함수 호출로 변경
                  setIsModalModify(false);
                  setIsModalOpen(true);
                }}
              >
                <span className="txt group-hover:text-themeBlack text-themeWhite !font-semibold">예약하기</span>
              </button>
            </div>
            <div className="relative overflow-hidden bg-white rounded-xl space-y-4">
              <div>
                <Select
                  label={dict("work.guestservices.meetingroom.select")}
                  placeholder={'회의실선택'}
                  value={selectedRoom}
                  onChange={(e) => setSelectedRoom(e)}
                  className="w-[120px] absolute left-0 top-[24px] meetselect"
                  style={{ width: 220 }}
                >
                  {meetingRoom?.map((room) => (
                    <Option key={room.id} value={room.id} className="meetoption">
                      {room.location} {room.roomName}
                    </Option>
                  ))}
                </Select>
              </div>
              <CommonCalendar
                events={scheduleList}
                onSelectSlot={handleDateClick}
                onSelectEvent={handleEventClick}
              />
            </div>

            {/* 예약 상세 모달 */}
            <Modal
              closable={{ "aria-label": "Custom Close Button" }}
              open={detailModalOpen}
              centered
              title={
                <div className="flex flex-col gap-2.5 justify-start items-start mb-[40px]">
                  <h2 className="text-f24 font-bold text-themeBlack mt-[20px] ml-[14px]">예약 정보</h2>
                  <h4 className="text-themeGray82 mt-[4px] ml-[14px]">Meeting Room 이용 당일에는 예약 수정 또는 취소가 불가능합니다.</h4>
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
              {detailModalContent && (<div className="px-[14px] pb-[20px]">
                <table className="w-full border-collapse">
                  <tbody>
                  <tr>
                    <th className="border border-themeGrayCC w-[20%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">회의 내용</th>
                    <td className="border border-themeGrayCC w-[30%] py-[12px] px-[16px]">{detailModalContent?.content}</td>
                    <th className="border border-themeGrayCC w-[20%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">예약형태</th>
                    <td className="border border-themeGrayCC w-[30%] py-[12px] px-[16px]">{detailModalContent?.paymentType}</td>
                  </tr>
                  <tr>
                    <th className="border border-themeGrayCC w-[20%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">Meeting Room</th>
                    <td className="border border-themeGrayCC w-[30%] py-[12px] px-[16px]">{detailModalContent?.roomName} {detailModalContent?.location}</td>
                    <th className="border border-themeGrayCC w-[20%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">예약자</th>
                    <td className="border border-themeGrayCC w-[30%] py-[12px] px-[16px]">{detailModalContent?.reserver} ({detailModalContent?.companyName})</td>
                  </tr>
                  <tr>
                    <th className="border border-themeGrayCC w-[20%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">예약일시</th>
                    <td className="border border-themeGrayCC w-[30%] py-[12px] px-[16px]">{detailModalContent?.resveDate} {detailModalContent?.resveStartTime} ~ {detailModalContent?.resveEndTime}</td>
                    <th className="border border-themeGrayCC w-[20%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">참석인원</th>
                    <td className="border border-themeGrayCC w-[30%] py-[12px] px-[16px]">{detailModalContent?.numberVisitors}</td>
                  </tr>
                  <tr>
                    <th className="border border-themeGrayCC w-[20%] text-f16 font-medium bg-[#e6e2e180] text-left py-[12px] px-[16px]">예약상태</th>
                    <td className={`border border-themeGrayCC w-[30%] py-[12px] px-[16px] ${detailModalContent?.status === "가계약" ? "text-[#CC0000]" : "text-[#0060CC]"}`}>{detailModalContent?.status}</td>
                  </tr>
                  </tbody>
                </table>

                <div className="mt-[20px] bg-[#e6e2e180] p-[20px]">
                  <p className="font-semibold">· Meeting Room 정보 - {detailModalContent?.roomName} {detailModalContent?.location}</p>
                  <div className="flex w-full mt-[8px] gap-[20px]">
                    <table className="w-full border-collapse">
                      <tbody>
                      <tr>
                        <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">호실</th>
                        <td className="border border-themeGrayCC w-[60%] text-f12 text-left py-[8px] px-[10px]">{detailRoom?.roomNumber}</td>
                      </tr>
                      <tr>
                        <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">위치</th>
                        <td className="border border-themeGrayCC w-[60%] text-f12 text-left py-[8px] px-[10px]">{detailRoom?.location}</td>
                      </tr>
                      <tr>
                        <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">최대 수용 가능 인원</th>
                        <td className="border border-themeGrayCC w-[60%] text-f12 text-left py-[8px] px-[10px]">{detailRoom?.capacity}명</td>
                      </tr>
                      <tr>
                        <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">운영 시간</th>
                        <td className="border border-themeGrayCC w-[60%] text-f12 text-left py-[8px] px-[10px]">{detailRoom?.startTime} ~ {detailRoom?.endTime} </td>
                      </tr>
                      <tr>
                        <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">유료 예약 시 이용 금액</th>
                        <td className="border border-themeGrayCC w-[60%] text-f12 text-left py-[8px] px-[10px]">시간 당 {detailRoom?.hourlyCost}원 (VAT 별도)</td>
                      </tr>
                      <tr>
                        <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">무료 예약 시 차감 시간</th>
                        <td className="border border-themeGrayCC w-[60%] text-f12 text-left py-[8px] px-[10px]">1시간 사용 예약 당 무료 예약 시간 1시간 차감</td>
                      </tr>
                      <tr>
                        <th className="border border-themeGrayCC w-[40%] text-f12 font-medium text-left py-[8px] px-[10px]">비고</th>
                        <td className="border border-themeGrayCC w-[60%] text-f12 text-left py-[8px] px-[10px]">1시간 단위로 예약 가능</td>
                      </tr>
                      </tbody>
                    </table>

                    <div className="w-full">
                      <Image
                        src={detailRoom?.imgPath || "/images/guestservices/img_office.png"}
                        alt="search_black"
                        priority
                        className=""
                        width={330}
                        height={222}
                      />
                    </div>


                  </div>
                </div>


                <div className="mt-[40px] flex gap-[20px] justify-center">
                  <button
                    className="mt-[8px] inline-block bg-themeBlack text-white border-none font-bold h-[30px] p-[6px_12px] border rounded border-themeBlack box-border
                      text-f12 lg:h-[37px] lg:p-[8px_16px] lg:text-f14"
                    onClick={() => {
                      const userConfirmed = confirm("Meeting Room을 예약 수정하시겠습니까?");
                      if (userConfirmed) {
                        setDetailModalOpen(false);
                        setScheduleForm({
                          roomId: selectedRoom || 1,
                          companyId: userInfo?.companyId || null,
                          paymentType: detailModalContent?.paymentType === "무료 예약" ? "free" : "payed",
                          content: detailModalContent?.content || null,
                          resveDate: detailModalContent?.resveDate || null,
                          resveStartTime: detailModalContent?.resveStartTime || null,
                          resveEndTime: detailModalContent?.resveEndTime || null,
                          email: userInfo?.email || null,
                          reserver: userInfo?.name || null,
                          tel: userInfo?.tel || null,
                          status: detailModalContent?.status === "가계약" ? "gs0101" : "gs0101",
                          note: detailModalContent?.note || null,
                        });
                        setIsModalModify(true);
                        setIsModalOpen(true);
                        console.log("수정될 내용", scheduleForm);
                      }
                    }}
                  >
                    수정 하기
                  </button>
                  <button
                    className="mt-[8px] inline-block bg-themeBlack text-white border-none font-bold h-[30px] p-[6px_12px] border rounded border-themeBlack box-border
                      text-f12 lg:h-[37px] lg:p-[8px_16px] lg:text-f14"
                    onClick={() => {
                      const userConfirmed = confirm("선택한 예약을 취소하시겠습니까?");
                      if (userConfirmed) {
                        deleteSchedule();
                      }
                    }}
                  >
                    예약 취소
                  </button>
                </div>

                
              </div>)}
            </Modal>


            {/* 예약하기 모달 */}
            <Modal
              closable={{ "aria-label": "Custom Close Button" }}
              open={isModalOpen}
              centered
              title={
                <div className="flex flex-col gap-2.5 justify-start items-start mb-[40px]">
                  <h1 className="text-f24 font-bold text-themeBlack mt-[20px] ml-[16px]">{isModalModify ? '예약 변경' : dict("work.guestservices.meetingroom.reservation")}</h1>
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
              <div className="guestmodal px-[16px] pb-[20px]">
                <ul className="flex flex-col gap-[20px] items-start">
                  <li className="w-full">
                    <dl className="flex flex-col gap-[18px]">
                      <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.type")}</dt>
                      <dd className="text-f14 pb-[10px]">
                        <Radio.Group
                          name="radiogroup"
                          className="grid grid-cols-2 w-full"
                          defaultValue={isModalModify ? (scheduleForm === "paid" ? 2 : 1) : 1}
                          onChange={(e) => {
                            setScheduleForm({
                              ...scheduleForm,
                              paymentType: e.target.value === 2 ? "paid" : "free"
                            });
                          }}
                          options={[
                            { value: 1, label: dict("work.guestservices.meetingroom.type1") + '( ' + dict("work.guestservices.meetingroom.type1_time1") + " : " + 10 + dict("work.guestservices.meetingroom.type1_time2") + " )" },
                            { value: 2, label: dict("work.guestservices.meetingroom.type2") }
                          ]}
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
                          value={scheduleForm?.title}
                          onChange={(e) => setScheduleForm({
                            ...scheduleForm,
                            content: e.target.value
                          })}
                          className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey w-full text-themeblack box-border flex-1"
                        />
                      </dd>
                    </dl>
                  </li>
                  <li className="w-full">
                    <dl className="flex flex-col gap-[18px]">
                      <dt className="text-f16 font-medium">{dict("work.guestservices.meetingroom.date")}</dt>
                      <dd className="flex gap-[20px] items-center">
                        <div className="w-full">
                          <DatePicker
                            locale={locale}
                            size="large"
                            onChange={(date, dateString) => {
                              setScheduleForm({
                                ...scheduleForm,
                                resveDate: dateString,
                              });
                            }}
                            placeholder={dict("work.guestservices.meetingroom.datePlaceholder")}
                            disabledDate={(current) => {
                              return (
                                current &&
                                (current <= today.endOf("day") || current > nextMonthEnd)
                              );
                            }}
                            // 월 패널이 바뀔 때도 강제로 제어
                            onPanelChange={(value, mode) => {
                              const month = value.month();
                              const min = today.month();
                              const max = today.add(1, "month").month();
                              if (mode === "date" && (month < min || month > max)) {
                                // 현재 월로 강제 리셋
                                setTimeout(() => {
                                  document.querySelector(".ant-picker-date-panel .ant-picker-header-prev-btn")?.click();
                                }, 100);
                              }
                            }}
                            className="custom-datepicker w-full"
                          />
                        </div>
                        
                        <div className="w-full flex gap-[10px] items-center">
                          {/* 시작 시간 선택 */}
                          <DatePicker
                            picker="time"
                            size="large"
                            format="HH:mm"
                            placeholder="시작 시간 선택"
                            value={scheduleForm.resveStartTime ? dayjs(scheduleForm.resveStartTime, "HH:mm:ss") : null}
                            onChange={handleStartTimeChange}
                            showTime={{
                              format: "HH:mm",
                              showNow: false,
                              showSecond: false,
                              defaultValue: dayjs("09:30", "HH:mm"),
                              disabledHours: () => {
                                const disabled = [];
                                for (let h = 0; h < 24; h++) {
                                  if (h < 9 || h > 20) disabled.push(h);
                                }
                                return disabled;
                              },
                              disabledMinutes: (selectedHour) => {
                                if (selectedHour >= 9 && selectedHour <= 18) {
                                  // 30분만 허용하고 나머지는 모두 disable
                                  return Array.from({ length: 60 }, (_, i) => i).filter((i) => ((i !== 30) && (i !== 0)));
                                }
                                // 9~20시 외의 시간대는 전체 분 비활성화 (모두 선택 불가)
                                return Array.from({ length: 60 }, (_, i) => i);
                              },
                            }}
                            needConfirm={false}
                            showNow={false}
                            showOK={false}
                            allowClear
                            className="w-full"
                          /> ~
                          {/* 종료 시간 자동 표시 (readonly) */}
                          <DatePicker
                            picker="time"
                            size="large"
                            format="HH:mm"
                            placeholder="종료 시간 자동 설정"
                            value={scheduleForm.resveEndTime ? dayjs(scheduleForm.resveEndTime, "HH:mm:ss") : null}
                            open={false} // 드롭다운 비활성화
                            readOnly
                            inputReadOnly
                            allowClear={false}
                            disabled
                            needConfirm={false}
                            showNow={false}
                            showOK={false}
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
                          placeholder={dict("work.guestservices.meetingroom.meetingPlaceholder")}
                          onChange={(e) => {
                            setScheduleForm({
                              ...scheduleForm,
                              roomId: e
                            })
                          }}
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
                          pattern="\d*" 
                          value={scheduleForm?.member}
                          onKeyDown={(e) => {
                            if (!/^[0-9]$/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Delete' && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') {
                              e.preventDefault();
                            }}
                          }
                          onChange={(e) => setScheduleForm({
                            ...scheduleForm,
                            numberVisitors: e.target.value
                          })}
                          className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
                        />
                      </dd>
                    </dl>
                  </li>
                  <li className="w-full">
                    <dl className="flex flex-col gap-[18px]">
                      <dt className="text-f16 font-medium">{'사용자'}</dt>
                      <dd className="text-f14">
                        <Input
                          value={'사용자'}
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
                          placeholder={dict("work.guestservices.meetingroom.notePlaceholder")}
                          value={scheduleForm?.note}
                          onChange={(e) => setScheduleForm({
                            ...scheduleForm,
                            note: e.target.value
                          })}
                          className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey w-full text-themeblack box-border flex-1"
                        />
                      </dd>
                    </dl>
                  </li>
                </ul>

                <p className="mt-[40px] text-center text-[#CC0000]">
                  { scheduleForm.paymentType === "paid" ? "유료 예약 이용 3일 전부터 예약 수정 또는 취소가 불가능합니다." : "무료 예약 이용 당일에는 예약 수정 또는 취소가 불가능합니다."}
                </p>

                { isModalModify ? (
                  <button
                    className="mt-[8px] mx-auto flex items-center justify-center bg-themeBlack text-white border-none font-bold h-[30px] p-[6px_12px] border rounded border-themeBlack box-border
                      text-f12 lg:h-[37px] lg:p-[8px_16px] lg:text-f14"
                    onClick={() => {
                      updateSchedule();
                    }}
                  >
                    {'수정하기'}
                  </button>
                ) : (
                  <button
                    className="mt-[8px] mx-auto flex items-center justify-center bg-themeBlack text-white border-none font-bold h-[30px] p-[6px_12px] border rounded border-themeBlack box-border
                      text-f12 lg:h-[37px] lg:p-[8px_16px] lg:text-f14"
                    onClick={() => {
                      saveSchedule();
                    }}
                  >
                    {dict("work.guestservices.meetingroom.confirm")}
                  </button>
                )}
                
              </div>
            </Modal>
          </div>
          <div className="mt-[80px] lg:mt-[150px]">
            <LineBanner data={banner} />
          </div>
        </div>
      ) : (<div className="wrap min-h-[50vh]"></div>)}
    </div>
  );
}
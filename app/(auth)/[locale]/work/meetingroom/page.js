// meetingroom/page.js
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";
import CommonCalendar from "@/app/components/common/Calendar/index";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import { parseJwt } from "@/app/lib/jwtUtils";
import { Input, Modal, Select, Radio, DatePicker, TimePicker } from "antd";
import icoClose from "@images/icon/ic_close.svg";
import icoNotice from "@images/icon/ic_notice.svg";
import dayjs from "dayjs";
import ReservationForm from "@/app/components/meetingroom/ReservationForm";
const { Option } = Select;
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

  const [selectedRoom, setSelectedRoom] = useState(1);
  const [scheduleList, setScheduleList] = useState([]);

  const shouldFetch = hasHydrated && accessToken && selectedRoom;

  const { data: meetingRoom } = useSWR(
    shouldFetch ? `/api/v1/meeting/room-list?isVip=N` : null,
    fetcher
  );
  const { data: roomList, mutate: mutateRoomList } = useSWR(
    shouldFetch ? `/api/v1/meeting?roomId=${selectedRoom}&isVip=N&lang=${currentLocale}` : null,
    fetcher
  );

  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0104?lang=${currentLocale}` : null,
    fetcherOnly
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
      const res2 = await _axios.get(`/api/v1/meeting/room-info?roomId=${selectedRoom}`);
      if (res2.data.success) {
        setDetailRoom(res2.data.data);
      }
    }
  };

  const logout = () => {
    try {
      removeAccessToken();
      setUser(null);
      router.push("/work");
    } catch (error) {
      console.error(error);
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
        alert(error?.response?.data.message);
      }
    } catch (error) {
      alert(error?.response?.data.message);
    }
  };

  useEffect(() => {
    if (detailId?.resource?.id) mutateRoomDetail();
  }, [detailId]);

  useEffect(() => {
    // console.log(user, userInfo);
    if (!roomList || !user || !userInfo) return;
    const mapped = roomList.map((item) => {
      const isOwner = item.companyId === userInfo.companyId && item.userId === user.id;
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

  useEffect(() => {
    if (!hasHydrated) return;
    if (accessToken) {
      const claims = parseJwt(accessToken);
      if (claims?.isReservation === "Y") {
        setUser(claims);
      } else {
        alert("회의실 예약이 불가능한 계정입니다.");
        router.push("/work");
      }
    }
  }, [hasHydrated, accessToken]);

    

  const handleEventClick = (event) => {
    if (event.isOwner) {
      setDetailId(event);
      setDetailModalOpen(true);
    } else {
      // alert("해당 예약은 상세정보를 확인할 수 없습니다.");
    }
  };

  const handleDateClick = ({ start }) => {
    console.log(start);
  };

  return (
    <div>
      <KeyVisualNoApi data={{
        mainImg: {
          src: "/images/guestservices/bg_work.png",
          alt: dict("work.guestservices.title"),
          title: dict("work.guestservices.title"),
          subtitle: <>{dict("work.guestservices.subtitle")}</>,
        }
      }} />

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
              <span>{userInfo?.companyName}</span>
              <span className="ml-[8px] text-f28"><span className="text-28 font-bold">{userInfo?.name}</span>님</span>
            </div>
            <button
              onClick={() => {
                setIsModalModify(false);
                setScheduleForm({
                  roomId: selectedRoom,
                  companyId: userInfo.companyId,
                  reserver: userInfo.name,
                  email: userInfo.email,
                  tel: userInfo.tel,
                  paymentType: "free",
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
              className="bg-black text-white px-4 py-2 rounded"
            >
              예약하기
            </button>
          </div>

          <div className="relative overflow-hidden bg-white space-y-4">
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


              <div className="absolute flex top-[34px] right-0 cursor-pointer gap-[4px] items-center text-[#666] font-medium"
                onClick={() => {
                  setNoticeModalOpen(true);
                }}
              >
                회의실 예약 규정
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
                // 내일 이후 날짜 클릭 시 예약 모달 오픈
                setIsModalModify(false);
                setScheduleForm({
                  roomId: selectedRoom,
                  companyId: userInfo.companyId,
                  reserver: userInfo.name,
                  email: userInfo.email,
                  tel: userInfo.tel,
                  paymentType: "free",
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
          <h2 className="mb-[40px] text-f24 font-bold text-themeBlack mt-[20px] ml-[16px]">{isModalModify ? '예약 변경' : dict("work.guestservices.meetingroom.reservation")}</h2>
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
          onClose={() => setIsModalOpen(false)}
          logout={() => logout()}
          userInfo={userInfo}
          dict={dict}
          selectedRoom={selectedRoom}
          meetingRoom={meetingRoom}
        />
      </Modal>

      
      <Modal
        closable={{ "aria-label": "" }}
        open={noticeModalOpen}
        centered
        title={
          <h2 className="mb-[40px] text-f24 font-bold text-themeBlack mt-[20px] ml-[14px]">Meeting Room 운영 규정</h2>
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
        <div className="px-[14px] pb-[20px]">
          <ol>
            <li>1. 위치 및 운영 시간
              <ul className="p-2">
                <li>① 위치 : 라운지(EAST/WEST)별 2개소가 위치하며, Meeting Room의 종류 및 운영 시간은 아래와 같다.<br />
                  <Image
                    src={'/images/guestservices/img_guide.png'}
                    width={500}
                    height={333}
                    alt="운영기준"
                    className="max-w-full h-auto my-3 mx-auto"
                  />
                </li>
                <li>② Meeting Room 종류<br />
                  <table className="p-2 w-full border m-2">
                    <tbody>
                      <tr>
                        <th className="border font-bold text-center p-2">구분</th><th className="border font-bold text-center p-2">면적(py)</th><th className="border font-bold text-center p-2">수용 인원</th><th className="border font-bold text-center p-2">비 고</th>
                      </tr>
                      <tr>
                        <td className="border text-center p-2">Meeting Room 1</td><td className="border text-center p-2">50py</td><td className="border text-center p-2">64명</td><td className="border text-center p-2">-</td>
                      </tr>
                      <tr>
                        <td className="border text-center p-2">Meeting Room 2</td><td className="border text-center p-2">20py</td><td className="border text-center p-2">15명</td><td className="border text-center p-2">-</td>
                      </tr>
                    </tbody>
                  </table>
                </li>
                <li>③ 운영 시간
                  <table className="p-2 w-full border m-2">
                    <tbody>
                      <tr>
                        <th className="border font-bold text-center p-2">구분</th><th className="border font-bold text-center p-2">평일</th><th className="border font-bold text-center p-2">토/일요일(공유일 포함)</th><th className="border font-bold text-center p-2">비 고</th>
                      </tr>
                      <tr>
                        <td className="border text-center p-2">운영 시간</td><td className="border text-center p-2">09:00 ~ 18:00</td><td className="border text-center p-2">미운영</td><td className="border text-center p-2">-</td>
                      </tr>
                      <tr>
                        <td className="border text-center p-2">Meeting Room 2</td><td className="border text-center p-2">20py</td><td className="border text-center p-2">15명</td><td className="border text-center p-2">-</td>
                      </tr>
                    </tbody>
                  </table>
                </li>
              </ul>
            </li>
            <li>
              2. 관리자는 라운지 관리 운영상 필요하다고 판단하는 경우, 임차인에게 서면 통지 후 라운지 운영 시간을 변경할 수 있다.
            </li>
            <li>
              3. 임차인은 입주한 동에 관계없이 EAST, WEST, Lounge 모두 이용 가능하다.
            </li>
          </ol>

          <h4 className="mt-4 mb-2 font-bold">제 16조 [Meeting Room 이용 요금]</h4>

          <ul>
            <li>1. 임차인은 임대차목적물의 면적에 따라 다음과 같이 Meeting Room 무료 이용 시간을 매월 제공받아 사용할 수 있다.</li>
            <li>2. Meeting Room 무료 이용 시간은 다른 Amenity 시설 이용 시간으로 전용하거나 익월로 이월할 수 없으며, 잔여 무료 이용 시간은 익월 초일 0시에 자동으로 소멸된다.</li>
            <li>3. Meeting Room 무료 이용 시간 제공 기준을 다음과 같이 한다.
              <table className="p-2 w-full border m-2">
                <tbody>
                  <tr>
                    <th colspan="2" className="border font-bold text-center p-2">구분</th><th className="border font-bold text-center p-2">내용</th>
                  </tr>
                  <tr>
                    <td className="border text-center p-2" rowspan="2">무료 이용 시간 제공 기준</td><td className="border text-center p-2">1개층 전체 임차</td><td className="border text-center p-2">1개층당 6시간/개월 제공</td>
                  </tr>
                  <tr>
                    <td className="border text-center p-2">1개층 분할 임차</td><td className="border text-center p-2">
                      200py 미만 1시간/개월 제공<br />
                      200py 이상 400py 미만 2시간/개월 제공<br />
                      400py 이상 600py 미만 3시간/개월 제공<br />
                      600py 이상 800py 미만 4시간/개월 제공<br />
                      800py 이상 1,00py 미만 5시간/개월 제공<br />
                      1,000py 이상 6시간/개월 제공
                    </td>
                  </tr>
                  <tr>
                    <td className="border text-center p-2" rowspan="2">무료 이용 시간 차감 기준</td><td className="border text-center p-2">Meeting Room 1</td><td className="border text-center p-2">1시간 이용 기준 무료 이용 시간 2시간 차감</td>
                  </tr>
                  <tr>
                    <td className="border text-center p-2">Meeting Room 2</td><td className="border text-center p-2">1시간 이용 기준 무료 이용 시간 1시간 차감</td>
                  </tr>
                  <tr>
                    <td className="border text-center p-2" rowspan="2" colspan="2">예약 변경 및 취소</td><td className="border text-center p-2">이용 1일 전까지 취소 및 변경 가능</td>
                  </tr>
                  <tr>
                    <td className="border text-center p-2">이용 당일 취소 및 변경 불가</td>
                  </tr>
                  <tr>
                    <td className="border font-bold text-center" colspan="3">&lt;임차인 Meeting Room 무료 이용 시간 제공 기준표&gt;</td>
                  </tr>
                </tbody>
              </table>
            </li>
            <li>4. 임차인은 무료 이용 시간 외에도 유료로 Meeting Room을 이용할 수 있다.</li>
          </ul>
        </div>
      </Modal>

      {/* 예약 상세 모달 */}
      <Modal
        closable={{ "aria-label": "" }}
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
              <td className="border border-themeGrayCC w-[30%] py-[12px] px-[16px]">{detailModalContent?.realUser} {detailModalContent?.companyName}</td>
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
                    id: detailModalContent?.id,
                    userId: user?.id || null,
                    roomId: selectedRoom || 1,
                    companyId: userInfo?.companyId || null,
                    paymentType: detailModalContent?.paymentType === "무료 예약" ? "free" : "payed",
                    content: detailModalContent?.content || null,
                    resveDate: detailModalContent?.resveDate || null,
                    resveStartTime: detailModalContent?.resveStartTime?.length === 5
                      ? detailModalContent.resveStartTime + ":00"
                      : detailModalContent?.resveStartTime,
                    resveEndTime: detailModalContent?.resveEndTime?.length === 5
                      ? detailModalContent.resveEndTime + ":00"
                      : detailModalContent?.resveEndTime,
                    email: userInfo?.email || null,
                    reserver: userInfo?.name || null,
                    tel: userInfo?.tel || null,
                    status: detailModalContent?.status === "가계약" ? "gs0101" : "gs0101",
                    note: detailModalContent?.note || null,
                    numberVisitors: detailModalContent?.numberVisitors || null,
                    realUser: detailModalContent?.realUser || null,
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

      <div className="mt-20">
        <LineBanner data={banner} />
      </div>
    </div>
  );
}

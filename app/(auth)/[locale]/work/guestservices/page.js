"use client";

import React, { useState, useContext, useEffect } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import KeyVisualNoApi from "@/app/components/common/keyVisualNoApi/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useAuthStore } from "@/app/store/auth";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import { parseJwt } from "@/app/lib/jwtUtils";
import { Input, message, Modal, Select } from "antd";
const { Option } = Select;

import icoClose from "@images/icon/ic_close.svg";
import CommonCalendar from "@/app/components/common/Calendar/index"; // 공통 캘린더 컴포넌트
// import Select from "@/components/common/Select";
// import Button from "@/components/common/Button";
// import { ModalContext } from "@/context/ModalContext";
// import ReservationForm from "@/components/modal/ReservationForm";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || {});

export default function WorkPage({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const { locale } = params;
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);

  const [isModalOpen, setIsModalOpen] = useState(false);


  const [user, setUser] = useState(null);

  const scheduleListByRoom = {};
  // onConfirm,
  // closeModal
  const defaultRooms = ["1 (WEST)", "2 (WEST)", "3 (WEST)"];
  const roomOptions = Object.keys(scheduleListByRoom).length
    ? Object.keys(scheduleListByRoom)
    : defaultRooms;

  const [selectedRoom, setSelectedRoom] = useState('회의실 선택');
  const scheduleList = scheduleListByRoom[selectedRoom] || [];
  // const { showModal } = useContext(ModalContext);

  const [scheduleForm, setScheduleForm] = useState({
    type: 1,
    title: "",
    time: null,
    room: null,
    member: null,
    info: null,
    message: null
  });

  const handleDateClick = ({ start }) => {
    console.log(start);
    // onConfirm?.({
    //   type: "date",
    //   date: start,
    //   room: selectedRoom,
    // });
    // closeModal?.();
  };

  const handleEventClick = (event) => {
    console.log(event);
    // onConfirm?.({ ...event, room: selectedRoom });
    // closeModal?.();
  };

  //공통 하단 이벤트 리스트
  const { data: meetingRoom } = useSWR(`/api/v1/meeting/room-list?isVip=N`,
    fetcher,
  );

  const { data: roomList } = useSWR(`/api/v1/meeting?roomId=1&isVip=N`,
    fetcher,
  );

  useEffect(() => {
    console.log(meetingRoom);
  }, [meetingRoom]);

  useEffect(() => {
    if (!hasHydrated) return;

    if (accessToken) {
      const claims = parseJwt(accessToken);
      setUser(claims);
    }
    console.log(user);
  }, [hasHydrated, accessToken]);

  // 공통 하단 배너
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0104?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  const workData = {
    mainImg: {
      src: "/images/guestservices/bg_work.png",
      alt: dict("work.guestservices.title"),
      title: dict("work.guestservices.title"),
      subtitle: <>{dict("work.guestservices.subtitle")}</>,
    },
  };

  return (
    <div className="">
      <KeyVisualNoApi data={workData} />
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
          <div className="flex items-end justify-between gap-4 mb-4">
            <Select
              label={dict("work.guestservices.meetingroom.select")}
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e)}
              className="w-[120px]"
              style={{ width: 220 }}
            >
              {meetingRoom?.map((room) => (
                <Option key={room.id} value={room.id}>
                  {room.location} {room.roomName}
                </Option>
              ))}
            </Select>
            <button
              onClick={() => {
                setIsModalOpen(true);
                // showModal({
                //   title: "회의실 에약하기",
                //   size: "lg",
                //   confirmButton: "저장",
                //   customButton: true,
                //   showCancel: true,
                //   children: ({ closeModal }) => (
                //     <ReservationForm
                //       room={selectedRoom}
                //       onSubmit={(newEvent) => {
                //         onConfirm?.(newEvent); // 외부 처리기 전달
                //         closeModal();
                //       }}
                //     />
                //   ),
                // });
              }}
            >
              예약하기
            </button>
          </div>
          <div className="overflow-hidden bg-white rounded-xl space-y-4">
            <CommonCalendar
              events={scheduleList}
              onSelectSlot={handleDateClick}
              onSelectEvent={handleEventClick}
            />
          </div>

          <Modal
            closable={{ "aria-label": "Custom Close Button" }}
            open={isModalOpen}
            centered
            title={
              <div className="flex flex-col gap-2.5 justify-start items-start lg:mt-10">
                <h1 className="text-f20 font-semibold text-themeBlack">{dict("work.guestservices.meetingroom.reservation")}</h1>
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
            <div>
              <ul>
                <li>
                  <dl>
                    <dt>{dict("work.guestservices.meetingroom.type")}</dt>
                    <dd>
                      <Input
                        placeholder={dict("work.guestservices.meetingroom.type")}
                        value={scheduleForm?.title}
                        onChange={(e) => setScheduleForm({
                          ...scheduleForm,
                          title: e.target.value
                        })}
                        className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
                      />
                    </dd>
                  </dl>
                </li>
                <li>
                  <dl>
                    <dt>{dict("work.guestservices.meetingroom.title")}</dt>
                    <dd>
                      <Input
                        placeholder={dict("work.guestservices.meetingroom.titlePlaceholder")}
                        value={scheduleForm?.title}
                        onChange={(e) => setScheduleForm({
                          ...scheduleForm,
                          title: e.target.value
                        })}
                        className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
                      />
                    </dd>
                  </dl>
                </li>
                <li>
                  <dl>
                    <dt>{dict("work.guestservices.meetingroom.date")}</dt>
                    <dd>
                      <Input
                        placeholder={dict("work.guestservices.meetingroom.datePlaceholder")}
                        value={scheduleForm?.title}
                        onChange={(e) => setScheduleForm({
                          ...scheduleForm,
                          title: e.target.value
                        })}
                        className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
                      />
                    </dd>
                  </dl>
                </li>
                <li>
                  <dl>
                    <dt>{dict("work.guestservices.meetingroom.date")}</dt>
                    <dd>
                      <Input
                        placeholder={dict("work.guestservices.meetingroom.datePlaceholder")}
                        value={scheduleForm?.title}
                        onChange={(e) => setScheduleForm({
                          ...scheduleForm,
                          title: e.target.value
                        })}
                        className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
                      />
                    </dd>
                  </dl>
                </li>
                <li>
                  <dl>
                    <dt>{dict("work.guestservices.meetingroom.meeting")}</dt>
                    <dd>
                      <Input
                        placeholder={dict("work.guestservices.meetingroom.meetingPlaceholder")}
                        value={scheduleForm?.title}
                        onChange={(e) => setScheduleForm({
                          ...scheduleForm,
                          title: e.target.value
                        })}
                        className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
                      />
                    </dd>
                  </dl>
                </li>
                <li>
                  <dl>
                    <dt>{dict("work.guestservices.meetingroom.member")}</dt>
                    <dd>
                      <Input
                        placeholder={dict("work.guestservices.meetingroom.memberPlaceholder")}
                        value={scheduleForm?.title}
                        onChange={(e) => setScheduleForm({
                          ...scheduleForm,
                          title: e.target.value
                        })}
                        className="p-2.5 rounded border border-themeLGrey placeholder-themeLGrey  text-themeblack box-border flex-1"
                      />
                    </dd>
                  </dl>
                </li>
              </ul>

              <button
                onClick={() => {
                  setIsModalOpen(false);
                }}
              >
                {dict("work.guestservices.meetingroom.confirm")}
              </button>
            </div>
          </Modal>
        </div>
        <div className="mt-[80px] lg:mt-[150px]">
          <LineBanner data={banner} />
        </div>
      </div>
    </div>
  );
}

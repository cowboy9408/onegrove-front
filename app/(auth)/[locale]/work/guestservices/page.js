"use client";

import React, { useState, useContext } from "react";
import { useTranslations, useLocale } from "next-intl";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import LineBanner from "@/app/components/common/LineBanner/page";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import { Select } from 'antd';
const { Option } = Select;

import CommonCalendar from "@/app/components/common/Calendar/index"; // 공통 캘린더 컴포넌트
// import Select from "@/components/common/Select";
// import Button from "@/components/common/Button";
// import { ModalContext } from "@/context/ModalContext";
// import ReservationForm from "@/components/modal/ReservationForm";


const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);

export default function WorkPage({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const { locale } = params;

  const scheduleListByRoom = {};
  // onConfirm,
  // closeModal
  const defaultRooms = ["1 (WEST)", "2 (WEST)", "3 (WEST)"];
  const roomOptions = Object.keys(scheduleListByRoom).length
    ? Object.keys(scheduleListByRoom)
    : defaultRooms;

  const [selectedRoom, setSelectedRoom] = useState(roomOptions[0]);
  const scheduleList = scheduleListByRoom[selectedRoom] || [];
  // const { showModal } = useContext(ModalContext);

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



  //하단 이벤트 리스트
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher,
  );
  
  const workData = {
    mainImg: {
      src: "/images/guestservices/bg_work.png",
      alt: dict("work.guestservices.title"),
      title: dict("work.guestservices.title"),
      subtitle: <>{dict("work.guestservices.subtitle")}</>,
    },
    
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: dict("work.lineBanner.title"),
      title: dict("work.lineBanner.title"),
      desc: <>{dict("work.lineBanner.desc")}</>,
      url: "/about",
    },
  };

  return (
    <div className="">
      <KeyVisual data={workData} />
      <div className="content-wrap">
        <div className="w-full pt-[60px] xl:pt-[150px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
          <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
            {dict("work.guestservices.listTitle")}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
            {dict("work.guestservices.listSubTitle")}
          </p>
        </div>
        <div className="max-w-[1200px] mx-[20px] lg:mx-auto">
          <div className="flex items-end justify-between gap-4 mb-4">
            <Select
              label="회의실 선택"
              value={selectedRoom}
              // onChange={(e) => setSelectedRoom(e.target.value)}
              className="w-40"
            >
              {roomOptions.map((room) => (
                <Option key={room} value={room}>
                  회의실 {room}
                </Option>
              ))}
            </Select>
            <button
              onClick={() => {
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
        </div>
        <div className="mt-[80px] lg:mt-[150px]">
          <LineBanner data={workData.lineBanner} />
        </div>
      </div>
    </div>
  );
}

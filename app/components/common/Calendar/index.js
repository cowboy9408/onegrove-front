import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import Image from "next/image";
import moment from "moment";
import icoClose from "@images/guestServices/icon-next.svg";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Modal } from "antd";

import "./style.scss";

// Moment 로컬라이저 설정
const localizer = momentLocalizer(moment);

export default function CommonCalendar({
  events = [],
  onSelectEvent,
}) {
  const [currentDate, setCurrentDate] = useState(new Date());

  // 모달 상태 관리
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const minDate = moment().subtract(1, "month").startOf("month").toDate();
  const maxDate = moment().add(1, "month").endOf("month").toDate();

  const handleSelectSlot = ({ start }) => {
    const clickedDate = moment(start).format("YYYY-MM-DD");

    // 해당 날짜의 이벤트 필터링
    const filteredEvents = events.filter((e) =>
      moment(e.start).format("YYYY-MM-DD") === clickedDate
    );

    setSelectedDate(clickedDate);
    setSelectedEvents(filteredEvents);
    // setIsModalOpen(true);
  };

  const CustomToolbar = ({ date, onNavigate }) => {
    const currentMonth = moment(date).format("YYYY년 MM월");

    const handleNavigate = (action) => {
      const newDate = moment(date);
      if (action === "PREV") newDate.subtract(1, "month");
      else if (action === "NEXT") newDate.add(1, "month");
      const newDateObj = newDate.toDate();
      if (newDateObj >= minDate && newDateObj <= maxDate) {
        setCurrentDate(newDateObj);
        onNavigate(action);
      }
    };

    return (
      <div className="rbc-toolbar flex justify-between items-center px-4 py-2">
        <button
          onClick={() => handleNavigate("PREV")}
          className="!border-0 !bg-transparent hover:bg-transparent"
        >
          <Image
            src={icoClose}
            width={24}
            height={24}
            alt="next"
            className="lg:w-[24px] lg:h-[24px] rotate-180"
          />
        </button>
        <span className="text-[24px] font-bold text-themeBlack">{currentMonth}</span>
        <button
          onClick={() => handleNavigate("NEXT")}
          className="!border-0 !bg-transparent hover:bg-transparent"
        >
          <Image
            src={icoClose}
            width={24}
            height={24}
            alt="next"
            className="lg:w-[24px] lg:h-[24px]"
          />
        </button>
      </div>
    );
  };

  return (
    <div className="bg-white">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        selectable
        style={{ minHeight: 600 }}
        views={["month"]}
        defaultView="month"
        date={currentDate}
        popup // more 보기 허용
        dayLayoutAlgorithm="no-overlap" // 겹치지 않게
        eventPropGetter={(event) => {
          const isOwner = event.isOwner;
          return {
            style: {
              backgroundColor: "transparent",
              color: isOwner ? "#3C3A34" : "#3c3a344d",
              whiteSpace: "normal",
              overflow: "visible",
              textOverflow: "clip",
              fontSize: "12px",
              padding: "2px 4px",
              borderRadius: "4px",
            },
          };
        }}
        messages={{
          next: "다음",
          previous: "이전",
          today: "오늘",
          month: "월",
        }}
        components={{
          toolbar: CustomToolbar,
        }}
        onSelectEvent={onSelectEvent}
      />
    </div>
  );
}
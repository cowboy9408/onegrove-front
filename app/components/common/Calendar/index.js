"use client";
import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import Image from "next/image";
import moment from "moment";
import icoClose from "@images/guestServices/icon-next.svg";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Modal } from "antd";

import "./style.scss";

const localizer = momentLocalizer(moment);

export default function CommonCalendar({
  events = [],
  onSelectEvent,
  onCreateReservation, // 새 예약 생성을 위한 콜백 추가
}) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const today = moment().startOf("day");
  const tomorrow = moment().add(1, "day").startOf("day");
  const minDate = moment().subtract(1, "month").startOf("month").toDate();
  const maxDate = moment().add(1, "month").endOf("month").toDate();

  const handleSelectSlot = ({ start }) => {
    const clicked = moment(start).startOf("day");

    // 내일 이후 날짜만 처리
    if (clicked.isSameOrAfter(tomorrow)) {
      const clickedDateStr = clicked.format("YYYY-MM-DD");

      const filteredEvents = events.filter(
        (e) => moment(e.start).format("YYYY-MM-DD") === clickedDateStr
      );

      // 예약 생성 콜백 실행
      onCreateReservation?.(clickedDateStr);
    }
  };

  const CustomToolbar = ({ date, onNavigate }) => {
    const currentMonth = moment(date).format("YYYY년 MM월");
    const prevMonthDate = moment(date).subtract(1, "month").startOf("month").toDate();
    const nextMonthDate = moment(date).add(1, "month").startOf("month").toDate();

    const canGoPrev = prevMonthDate >= minDate;
    const canGoNext = nextMonthDate <= maxDate;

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
          onClick={() => canGoPrev && handleNavigate("PREV")}
          disabled={!canGoPrev}
          className={`!border-0 !bg-transparent hover:bg-transparent transition-opacity ${
            canGoPrev ? "" : "opacity-30 cursor-not-allowed"
          }`}
        >
          <Image
            src={icoClose}
            width={24}
            height={24}
            alt="prev"
            className="lg:w-[24px] lg:h-[24px] rotate-180"
          />
        </button>
        <span className="text-[24px] font-bold text-themeBlack">{currentMonth}</span>
        <button
          onClick={() => canGoNext && handleNavigate("NEXT")}
          disabled={!canGoNext}
          className={`!border-0 !bg-transparent hover:bg-transparent transition-opacity ${
            canGoNext ? "" : "opacity-30 cursor-not-allowed"
          }`}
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
        onSelectSlot={handleSelectSlot}
        style={{ minHeight: 600 }}
        views={["month"]}
        defaultView="month"
        date={currentDate}
        popup
        dayLayoutAlgorithm="no-overlap"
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
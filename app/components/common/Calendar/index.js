"use client";
import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import moment from "moment";
import icoNext from "@images/guestservices/icon-next.svg";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "./style.scss";

const localizer = momentLocalizer(moment);

export default function CommonCalendar({
  events = [],
  onSelectEvent,
  onCreateReservation,
}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentLocale = useLocale();
  const dict = useTranslations();
  const today = moment().startOf("day");
  const tomorrow = moment().add(1, "day").startOf("day");
  const minDate = moment().subtract(1, "month").startOf("month").toDate();
  const maxDate = moment().add(1, "month").endOf("month").toDate();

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

  const handleSelectSlot = ({ start }) => {
    const clicked = moment(start).startOf("day");
    const clickedDateStr = clicked.format("YYYY-MM-DD");
    const day = clicked.day();

    // 주말 또는 공휴일이면 클릭 무시
    if (day === 0 || day === 6 || HOLIDAYS.includes(clickedDateStr)) return;

    // 이번달과 다음달까지만 선택 가능하도록 제한
    const maxSelectableDate = moment().add(1, "month").endOf("month");
    if (clicked.isAfter(maxSelectableDate)) return;

    if (clicked.isSame(moment(), "day")) {
      onCreateReservation?.(clickedDateStr);
    } else if (clicked.isAfter(moment(), "day")) {
      onCreateReservation?.(clickedDateStr);
    }
  };

  const CustomToolbar = ({ date, onNavigate }) => {
    const currentMonth = moment(date).format("YYYY년 MM월");
    const prevMonthDate = moment(date)
      .subtract(1, "month")
      .startOf("month")
      .toDate();
    const nextMonthDate = moment(date)
      .add(1, "month")
      .startOf("month")
      .toDate();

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
      <div className="rbc-toolbar flex justify-between items-center pb-[82px] !mb-0 lg:px-4 lg:py-5">
        <button
          onClick={() => canGoPrev && handleNavigate("PREV")}
          disabled={!canGoPrev}
          className={`!border-0 !bg-transparent hover:bg-transparent transition-opacity !px-2 !lg:px-8 ${
            canGoPrev ? "" : "opacity-30 cursor-not-allowed"
          }`}
        >
          <Image
            src={icoNext}
            width={24}
            height={24}
            alt="prev"
            className="lg:w-[24px] lg:h-[24px] w-5 h-5 rotate-180"
          />
        </button>
        <span className="lg:text-f24 text-f18 font-bold text-themeBlack">
          {currentMonth}
        </span>
        <button
          onClick={() => canGoNext && handleNavigate("NEXT")}
          disabled={!canGoNext}
          className={`!border-0 !bg-transparent hover:bg-transparent transition-opacity !px-2 !lg:px-8 ${
            canGoNext ? "" : "opacity-30 cursor-not-allowed"
          }`}
        >
          <Image
            src={icoNext}
            width={24}
            height={24}
            alt="next"
            className="lg:w-[24px] lg:h-[24px] w-5 h-5"
          />
        </button>
      </div>
    );
  };

  const CustomDateHeader = ({ date }) => {
    const day = moment(date).day();
    const dateStr = moment(date).format("YYYY-MM-DD");
    const isWeekend = day === 0 || day === 6;
    const isHoliday = HOLIDAYS.includes(dateStr);
    
    // 현재 표시되는 달과 비교하여 이전달/다음달인지 확인
    const isCurrentMonth = moment(date).isSame(currentDate, 'month');
    
    // 현재 달이 아닌 경우는 기본 스타일 사용 (react-big-calendar 기본 opacity 적용)
    if (!isCurrentMonth) {
      return <span>{moment(date).date()}</span>;
    }
    
    // 현재 달의 경우
    let textColor = '';
    let shouldApplyOpacity = false;
    
    if (day === 0) { // 일요일
      textColor = '#CC0000';
      // 현재 달의 일요일은 opacity 적용하지 않음
    } else if (day === 6) { // 토요일
      textColor = '#0060CC';
      // 현재 달의 토요일은 opacity 적용하지 않음
    } else if (isHoliday) {
      // 현재 달의 공휴일만 opacity 적용
      shouldApplyOpacity = true;
    }

    return (
      <span 
        className={shouldApplyOpacity ? "opacity-20" : ""}
        style={textColor ? { color: textColor } : {}}
      >
        {moment(date).date()}
      </span>
    );
  };

  // 요일 헤더 커스터마이징
  const CustomHeader = ({ date }) => {
    const day = moment(date).day();
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    let textColor = '';
    if (day === 0) { // 일요일
      textColor = '#CC0000';
    } else if (day === 6) { // 토요일
      textColor = '#0060CC';
    }

    return (
      <span style={textColor ? { color: textColor } : {}}>
        {dayNames[day]}
      </span>
    );
  };

  const CustomEvent = ({ event }) => {
    const { isOwner, resource } = event;
    return (
      <div className="custom-event-content">
        {isOwner ? (
          <>
            <div className={`text-[#fff] text-[12px] pt-[4px] pb-[3px] px-[4px] min-w-[118px] cursor-pointer ${resource.status === "예약 확정" ? "bg-[#798CB1] hover:bg-[#4C5975]" : "bg-[#BF754D] hover:bg-[#94471C]"}`}>
              <span className={`
                ${resource.paymentType === "무료" ? "text-[#3C3A34] bg-[#E6E2E1]" : "text-[#E6E2E1] bg-[#3C3A34]"}
                inline-block font-bold text-[12px] mr-[4px] py-[2px] px-[7px]`}
              >
                  {currentLocale === 'ko' ? resource.paymentType : (resource.paymentType === "무료" ? 'Free' : 'Paid')}
              </span>
              <span className="inline-block text-[#fff] font-medium">{resource.resveStartTime} ~ {resource.resveEndTime}</span>
              <div className="text-[#fff] text-[12px]">{resource.realUser} ({resource.companyName})</div>
            </div>
          </>
        ) : (
          <div className="text-[#3C3A34] opacity-30 text-[12px] py-[2px] px-[4px] min-w-[118px] hover:bg-[#E6E2E180]">
            {resource.resveStartTime} ~ {resource.resveEndTime} {currentLocale === 'ko' ? '예약됨' : 'Reserved'}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white pt-0">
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
        eventPropGetter={(event) => ({
          style: {
            backgroundColor: "transparent",
            whiteSpace: "normal",
            overflow: "visible",
            textOverflow: "clip",
            fontSize: "12px",
            padding: "2px 4px",
            borderRadius: "4px",
          },
        })}
        messages={{
          next: "다음",
          previous: "이전",
          today: "오늘",
          month: "월",
        }}
        components={{
          toolbar: CustomToolbar,
          event: CustomEvent,
          month: {
            dateHeader: CustomDateHeader,
            header: CustomHeader, // 요일 헤더 컴포넌트 추가
          },
        }}
        onSelectEvent={onSelectEvent}
      />
    </div>
  );
}

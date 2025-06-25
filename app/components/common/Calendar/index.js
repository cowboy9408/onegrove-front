import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Modal } from "antd";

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
  const maxDate = moment().add(2, "month").endOf("month").toDate();

  const handleSelectSlot = ({ start }) => {
    const clickedDate = moment(start).format("YYYY-MM-DD");

    // 해당 날짜의 이벤트 필터링
    const filteredEvents = events.filter((e) =>
      moment(e.start).format("YYYY-MM-DD") === clickedDate
    );

    setSelectedDate(clickedDate);
    setSelectedEvents(filteredEvents);
    setIsModalOpen(true);
  };

  const CustomToolbar = ({ date, onNavigate }) => {
    const currentMonth = moment(date).format("YYYY.MM");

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
          className="text-themeBlack font-semibold hover:text-themeGray82 !border-0"
        >
          &lt;
        </button>
        <span className="text-lg font-bold text-themeBlack">{currentMonth}</span>
        <button
          onClick={() => handleNavigate("NEXT")}
          className="text-themeBlack font-semibold hover:text-themeGray82 !border-0"
        >
          &gt;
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
        onSelectEvent={onSelectEvent}
        // onSelectSlot={handleSelectSlot}
        popup
        views={["month"]}
        defaultView="month"
        date={currentDate}
        messages={{
          next: "다음",
          previous: "이전",
          today: "오늘",
          month: "월",
        }}
        timeslots={2}
        step={30}
        components={{
          toolbar: CustomToolbar,
        }}
      />

      {/* 모달 */}
      <Modal
        title={"예약 현황"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        {selectedEvents.length === 0 ? (
          <p>예약된 일정이 없습니다.</p>
        ) : (
          <ul className="space-y-2">
            {selectedEvents.map((e, idx) => (
              <li key={idx} className="text-sm">
                <span className="font-semibold">{e.title}</span>
                <br />
                <span>
                  {moment(e.start).format("HH:mm")} ~ {moment(e.end).format("HH:mm")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Modal>
    </div>
  );
}
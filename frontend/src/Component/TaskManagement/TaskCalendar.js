import React, { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import './TaskCalendar.css'; // Your custom CSS
import { useNavigate } from "react-router-dom";

const TaskCalendar = () => {
  const navigate = useNavigate();
  const [date] = useState(new Date());

  const handleDateClick = (selectedDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);
    
    const formattedDate = [
      selectedDate.getFullYear(),
      String(selectedDate.getMonth() + 1).padStart(2, '0'),
      String(selectedDate.getDate()).padStart(2, '0')
    ].join('-');
    

    if (selectedDate < today) {
      navigate(`/task-summary/${formattedDate}`);
    } else {
      navigate(`/add-task/${formattedDate}`);
    }
  };

  // Add class for past days
  const tileClassName = ({ date: tileDate, view }) => {
    if (view === "month") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      tileDate.setHours(0, 0, 0, 0);
      if (tileDate < today) {
        return 'past-day';  // CSS class for gray background
      }
    }
    return null;
  };

  const handleReportClick = () => {
    navigate("/task-report");
  };

  return (
    <div className="calendar-container">
      <h2 className="calendar-title">📅 Select a Date</h2>
      <Calendar
        onClickDay={handleDateClick}
        value={date}
        className="calendar"
        tileClassName={tileClassName}
      />
      <div className="calendar-footer">
        <button 
          onClick={handleReportClick}
          className="report-button"
          title="Generate Task Report"
        >
          📊 Task Report
        </button>
      </div>
    </div>
  );
};

export default TaskCalendar;

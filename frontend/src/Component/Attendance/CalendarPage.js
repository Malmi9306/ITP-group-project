import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useNavigate } from "react-router-dom";
//import bgImage from "../../assets/images/attendance4.jpg";

export default function CalendarPage() {
  const navigate = useNavigate();
  const handleDateClick = (info) => {
    const selectedDate = info.dateStr;
    navigate(`/attendance/${selectedDate}`);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      <div className="p-6 max-w-7xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/admin-page")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-800 rounded-xl font-semibold shadow-lg hover:bg-blue-50 transition-all duration-300 border border-blue-200 hover:border-blue-300 hover:shadow-xl"
          >
            <span>←</span>
            Back to Admin Dashboard
          </button>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-blue-200/50 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-800 mb-2">
              Attendance Calendar
            </h1>
            <p className="text-blue-600 text-lg">
              Click on a date to view attendance records
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-xl p-6 border border-blue-100">
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                left: "prev,next today",
                center: "title",
                right: "dayGridMonth,dayGridWeek,dayGridDay",
              }}
              dateClick={(info) => {
                const today = new Date().toISOString().split("T")[0];
                if (info.dateStr <= today) {
                  handleDateClick(info);
                }
              }}
              validRange={{
                end: new Date(new Date().setDate(new Date().getDate() + 1))
                  .toISOString()
                  .split("T")[0],
              }}
              height="auto"
              selectable={true}
              eventDisplay="block"
              dayCellClassNames="hover:bg-blue-50 transition cursor-pointer"
              eventClassNames="bg-blue-600 text-white px-2 py-1 rounded text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
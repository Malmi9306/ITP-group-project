import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ViewBookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/bookings/${id}`)
      .then((res) => setBooking(res.data))
      .catch(() => alert("Booking not found"));
  }, [id]);

  if (!booking) return <p>Loading booking details...</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow mt-10">
      <h2 className="text-2xl font-bold mb-4">View Booking (Past)</h2>
      <p><strong>Villa:</strong> {booking.villaName}</p>
      <p><strong>Customer:</strong> {booking.customerName}</p>
      <p><strong>Start Date:</strong> {booking.startDate.split("T")[0]}</p>
      <p><strong>End Date:</strong> {booking.endDate.split("T")[0]}</p>
      <p><strong>Notes:</strong> {booking.notes}</p>
      <button
        className="mt-4 bg-gray-600 text-white px-4 py-2 rounded"
        onClick={() => navigate("/admin/booking-calendar")}
      >
        Back
      </button>
    </div>
  );
};

export default ViewBookingDetails;

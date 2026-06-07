import React, { useEffect, useState } from "react";
import axios from "axios";
import "./FeedbackDetails.css";

const URL = "http://localhost:5000/feedback"; // ✅ match backend route

const fetchHandler = async () => {
  return await axios.get(URL).then((res) => res.data);
};

function FeedbackDetails() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetchHandler().then((data) => {
      setFeedbacks(Array.isArray(data) ? data : []); // ✅ backend sends array
    });
  }, []);

  return (
    <div className="feedback-container">
      <h1>Feedback Details</h1>

      {feedbacks.length > 0 ? (
        <table className="feedback-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.map((fb) => (
              <tr key={fb._id}>
                <td>{fb.name}</td>
                <td>{fb.email}</td>
                <td>{fb.rating} ⭐</td>
                <td>{fb.comment}</td>
                <td>{new Date(fb.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No feedback records found.</p>
      )}
    </div>
  );
}

export default FeedbackDetails;

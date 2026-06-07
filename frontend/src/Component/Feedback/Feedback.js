import React from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Feedback.css";

function Feedback({ id, feedback }) {
  const { guestId, feedbackId, rating, comment, adminId, email } = feedback;

  const navigate = useNavigate();

  // Get current user information
  const getCurrentUserEmail = () => {
    return localStorage.getItem("userEmail");
  };

  const currentUserEmail = getCurrentUserEmail();

  const deleteHandler = async () => {
    try {
      await axios.delete(`http://localhost:5000/feedback/${id}`, {
        data: { email: currentUserEmail }
      });
      window.location.reload();
    } catch (error) {
      console.error("Error deleting feedback:", error);
    }
  };

  return (
    <tr>
      <td>{guestId}</td>
      <td>{feedbackId}</td>
      <td>{rating}</td>
      <td>{comment}</td>
      <td>{adminId}</td>
      <td className="btn-container">
        {currentUserEmail && currentUserEmail === email ? (
          <>
            <Link to={`/feedbackdetails/${id}`} className="update-btn">Update</Link>
            <button onClick={deleteHandler} className="delete-btn">Delete</button>
          </>
        ) : (
          <span className="text-gray-400">-</span>
        )}
      </td>
    </tr>
  );
}

export default Feedback;

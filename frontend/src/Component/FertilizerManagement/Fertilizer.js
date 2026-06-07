import React from 'react';
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import './Fertilizer.css';

function Fertilizer({ id, fertilizer = {} }) {
  const {
    fertilizerType = "N/A",
    QuantityRequired = "N/A",
    ApplicationDate = "N/A",
    Purpose = "N/A",
  } = fertilizer;

  const navigate = useNavigate();

  const deleteHandler = async () => {
    try {
      await axios.delete(`http://localhost:5000/fertilizers/${id}`);
      navigate("/fertilizerdetails");
    } catch (error) {
      console.error("Error deleting fertilizer:", error);
    }
  };

  return (
    <div style={{ border: "1px solid gray", padding: "1rem", margin: "1rem" }}>
      <h2>Fertilizer Display</h2>
      <p><strong>ID:</strong> {id}</p>
      <p><strong>Fertilizer Type:</strong> {fertilizerType}</p>
      <p><strong>Quantity Required:</strong> {QuantityRequired}</p>
      <p><strong>Application Date:</strong> {ApplicationDate}</p>
      <p><strong>Purpose:</strong> {Purpose}</p>
      
     <Link to={`/fertilizerdetails/update/${id}`}>Update</Link>
      <button onClick={deleteHandler} style={{ marginLeft: "1rem" }}>Delete</button>
    </div>
  );
}

export default Fertilizer;

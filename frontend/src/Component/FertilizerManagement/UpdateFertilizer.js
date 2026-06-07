import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './UpdateFertilizer.css';


function UpdateFertilizer() {
  const [inputs, setInputs] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchHandler = async () => {
      await axios
         .get(`http://localhost:5000/fertilizers/${id}`)
         .then((res) => res.data)
         .then((data) => setInputs(data.fertilizer));
    };
    fetchHandler();
  }, [id]);
        

  const sendRequest = async () => {
    await axios
       .put(`http://localhost:5000/fertilizers/${id}`, {
        fertilizerType: inputs.fertilizerType,
        QuantityRequired: inputs.QuantityRequired,
        ApplicationDate: inputs.ApplicationDate,
        Purpose: inputs.Purpose,
      })
      .then((res) => res.data);
    
  };

  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await sendRequest();
    navigate("/fertilizerdetails");
  };

  return (
    <div>
      <h1>Update Fertilizer</h1>
      <form onSubmit={handleSubmit}>
        <label>Fertilizer Type</label>
        <input
          type="text"
          name="fertilizerType"
          onChange={handleChange}
          value={inputs.fertilizerType || ""}
          required
        />
        <br />

        <label>Quantity Required</label>
        <input
          type="text"
          name="QuantityRequired"
          onChange={handleChange}
          value={inputs.QuantityRequired || ""}
          required
        />
        <br />

        <label>Application Date</label>
        <input
          type="text"
          name="ApplicationDate"
          onChange={handleChange}
          value={inputs.ApplicationDate || ""}
          required
        />
        <br />

        <label>Purpose</label>
        <input
          type="text"
          name="Purpose"
          onChange={handleChange}
          value={inputs.Purpose || ""}
          required
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UpdateFertilizer;

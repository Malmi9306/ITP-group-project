import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Nav from '../Nav/Nav';
import './AddFertilizer.css';

function AddFertilizer() {
  const navigate = useNavigate();
  const [inputs,setInputs] = useState({
        fertilizerType:"",
        QuantityRequired:"",
        ApplicationDate:"",
        Purpose:"",
        

  });
  const handleChange =(e)=>{
    setInputs((prevState)=> ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(inputs);
    await sendRequest();
    navigate("/fertilizerdetails");
  };

  const sendRequest = async () => {
    try {
      await axios.post("http://localhost:5000/fertilizers", {
        fertilizerType: inputs.fertilizerType,
        QuantityRequired: inputs.QuantityRequired,
        ApplicationDate: inputs.ApplicationDate,
        Purpose: inputs.Purpose,
        
      });
    } catch (err) {
      console.error("Failed to submit fertilizer:", err);
    }
  };

  return (
    <div>
        <Nav/>
      <h1>Add Fertilizer</h1>
      <form onSubmit={handleSubmit}>
         <label>Fertilizer Type</label>
         <br />
         <input type="text" name="fertilizerType"  onChange={handleChange} value={inputs.fertilizerType} required></input>
         <br></br>
         <br></br>
        <label>Quantity Required</label>
        <br />
         <input type="number" name="QuantityRequired" onChange={handleChange} value={inputs.QuantityRequired} required></input> 
         <br></br>
         <br></br>
         <label>Application Date</label>
         <br />
        <input type="date" name="ApplicationDate" onChange={handleChange} value={inputs.ApplicationDate} required></input>  
        <br></br>
        <br></br>
        <label>Purpose</label>
        <br />
        <input type="text" name="Purpose" onChange={handleChange} value={inputs.Purpose} required></input>   
        <br></br>
        <br></br>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default AddFertilizer


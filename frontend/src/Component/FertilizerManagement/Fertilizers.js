import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Fertilizer from './Fertilizer';
import Nav from '../Nav/Nav';
import './Fertilizers.css';


const URL = "http://localhost:5000/fertilizers";

const fetchHandler = async () => {
  return await axios.get(URL).then((res) => res.data);
};

function Fertilizers() {
  const [fertilizers, setFertilizers] = useState();
  const navigate = useNavigate();

  useEffect(() => {
  fetchHandler().then((data) => {
    console.log("✅ Fetched Fertilizer Data:", data); // 🔍 Debug log
    setFertilizers(data.fertilizers);
  });
}, []);


  return (
    <div>
      <Nav />
      <br />
      <h1>Fertilizer Details</h1>
      <button onClick={() => navigate("/addfertilizer")}>Add Fertilizer</button>
      <div>
         {fertilizers && fertilizers.length > 0 ? (
            fertilizers.map((fertilizer, i) => (
              <div key={i}>
                 <Fertilizer id={fertilizer._id} fertilizer={fertilizer} />
              </div>
            ))
          ) : (
             <p>No fertilizer records found.</p>
          )}
      </div>
    </div>
  );
}

export default Fertilizers;

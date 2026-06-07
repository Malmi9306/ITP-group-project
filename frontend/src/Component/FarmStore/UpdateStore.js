import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './UpdateStore.css';


function UpdateStore() {
  const [inputs, setInputs] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchHandler = async () => {
      await axios
        .get(`http://localhost:5000/farmstore/${id}`)
        .then((res) => res.data)
        .then((data) => setInputs(data.store));
    };
    fetchHandler();
  }, [id]);

  const sendRequest = async () => {
    await axios
      .put(`http://localhost:5000/farmstore/${id}`, {
        inventoryId: inputs.inventoryId,
        itemName: inputs.itemName,
        category: inputs.category,
        quantity: inputs.quantity,
        unitPrice: inputs.unitPrice,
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
    navigate("/storedetails");
  };

  return (
    <div>
      <h1>Update Store</h1>
      <form onSubmit={handleSubmit}>
        <label>Inventory Id</label>
        <input type="text" name="inventoryId" onChange={handleChange} value={inputs.inventoryId || ""} required />
        <br />

        <label>Item Name</label>
        <input type="text" name="itemName" onChange={handleChange} value={inputs.itemName || ""} required />
        <br />

        <label>Category</label>
        <input type="text" name="category" onChange={handleChange} value={inputs.category || ""} required />
        <br />

        <label>Quantity</label>
        <input type="text" name="quantity" onChange={handleChange} value={inputs.quantity || ""} required />
        <br />

        <label>Unit Price</label>
        <input type="text" name="unitPrice" onChange={handleChange} value={inputs.unitPrice || ""} required />
        <br /><br />


        <button>Submit</button>
      </form>
    </div>
  );
}

export default UpdateStore;
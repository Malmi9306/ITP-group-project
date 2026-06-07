import React from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Store.css";

function Store({ id, store }) {
  const { inventoryId, itemName, category, quantity, unitPrice } = store;


  const deleteHandler = async () => {
    try {
      await axios.delete(`http://localhost:5000/farmstore/${id}`);
      window.location.reload();
    } catch (error) {
      console.error("Error deleting store:", error);
    }
  };

  return (
    <tr>
      <td>{inventoryId}</td>
      <td>{itemName}</td>
      <td>{category}</td>
      <td>{quantity}</td>
      <td>{unitPrice}</td>
      <td className="btn-container">
        <Link to={`/storedetails/${id}`} className="update-btn">
          Update
        </Link>
        <button onClick={deleteHandler} className="delete-btn">
          Delete
        </button>
      </td>
    </tr>
  );
}

export default Store;

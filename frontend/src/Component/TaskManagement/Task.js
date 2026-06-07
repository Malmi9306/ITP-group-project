import React from 'react';
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import './Task.css';


function Task({ id, task }) {
  const { 
    taskName, 
    dueDate, 
    expectedCompletionDate, 
    isCompleted, 
    taskType 
  } = task;

  const navigate = useNavigate();

  const deleteHandler = async () => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      navigate("/taskdetails");
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div style={{ border: "1px solid gray", padding: "1rem", margin: "1rem" }}>
      <h2>Task Display</h2>
      <p><strong>ID:</strong> {id}</p>
      <p><strong>Task Name:</strong> {taskName}</p>
      <p><strong>Due Date:</strong> {dueDate}</p>
      <p><strong>Expected Completion Date:</strong> {expectedCompletionDate}</p>
      <p><strong>Is Completed:</strong> {isCompleted ? "Yes" : "No"}</p>
      <p><strong>Task Type:</strong> {taskType}</p>
      <Link to={`/taskdetails/${id}`}>Update</Link>
      <button onClick={deleteHandler} style={{ marginLeft: "1rem" }}>Delete</button>
    </div>
  );
}

export default Task;

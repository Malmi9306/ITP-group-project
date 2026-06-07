import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './UpdateTask.css';


function UpdateTask() {
  const [inputs, setInputs] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchHandler = async () => {
      await axios
        .get(`http://localhost:5000/tasks/${id}`)
        .then((res) => res.data)
        .then((data) => setInputs(data.Task));
    };
    fetchHandler();
  }, [id]);

  const sendRequest = async () => {
    await axios
      .put(`http://localhost:5000/tasks/${id}`, {
        taskName: inputs.taskName,
        dueDate: inputs.dueDate,
        expectedCompletionDate: inputs.expectedCompletionDate,
        isCompleted: inputs.isCompleted === "true" || inputs.isCompleted === true,
        taskType: inputs.taskType,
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
    navigate("/taskdetails");
  };

  return (
    <div>
      <h1>Update Task</h1>
      <form onSubmit={handleSubmit}>
        <label>Task Name</label>
        <input
          type="text"
          name="taskName"
          onChange={handleChange}
          value={inputs.taskName || ""}
          required
        />
        <br />

        <label>Due Date</label>
        <input
          type="date"
          name="dueDate"
          onChange={handleChange}
          value={inputs.dueDate || ""}
          required
        />
        <br />

        <label>Expected Completion Date</label>
        <input
          type="date"
          name="expectedCompletionDate"
          onChange={handleChange}
          value={inputs.expectedCompletionDate || ""}
          required
        />
        <br />

        <label>Is Completed</label>
        <select
          name="isCompleted"
          onChange={handleChange}
          value={inputs.isCompleted === true || inputs.isCompleted === "true" ? "true" : "false"}
          required
        >
          <option value="false">No</option>
          <option value="true">Yes</option>
        </select>
        <br />

        <label>Task Type</label>
        <input
          type="text"
          name="taskType"
          onChange={handleChange}
          value={inputs.taskType || ""}
          required
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UpdateTask;

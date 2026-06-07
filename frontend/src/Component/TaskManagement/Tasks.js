import React, { useEffect, useState } from 'react';
import axios from "axios";
import Task from './Task';
import Nav from '../Nav/Nav';
import './Tasks.css';


const URL = "http://localhost:5000/tasks";

const fetchHandler = async () => {
  return await axios.get(URL).then((res) => res.data);
};

function Tasks() {
  const [tasks, setTasks] = useState();

  useEffect(() => {
    fetchHandler().then((data) => {
      console.log("Fetched Tasks:", data); // ✅ Logging to verify
      setTasks(data.Task);
    });
  }, []);

  return (
    <div>
      <Nav />
      <br />
      <h1>Task Details</h1>
      <div>
        {tasks && tasks.length > 0 ? (
          tasks.map((task, i) => (
            <div key={i}>
              <Task id={task._id} task={task} />
            </div>
          ))
        ) : (
          <p>No task records found.</p>
        )}
      </div>
    </div>
  );
}

export default Tasks;


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const TaskDayDetails = () => {
  const { date } = useParams(); // date from URL
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch tasks for the date
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/tasks/date/${date}`);
        setTasks(res.data.tasks || []);
      } catch (err) {
        console.error("Error loading tasks:", err);
        setTasks([]);
      }
      setLoading(false);
    };
    fetchTasks();
  }, [date]);

  // Toggle completion status for a task
  const toggleComplete = async (taskId, currentStatus) => {
    try {
      await axios.put(`http://localhost:5000/tasks/${taskId}`, {
        isCompleted: !currentStatus,
      });
      // Update local state
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === taskId ? { ...task, isCompleted: !currentStatus } : task
        )
      );
    } catch (err) {
      console.error("Failed to update task status", err);
    }
  };

  const completedCount = tasks.filter((t) => t.isCompleted).length;

  // Button click handler to add new task for this date
  const handleAddTaskClick = () => {
    navigate(`/add-task/${date}`);
  };

  if (loading) return <p>Loading tasks...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4 text-green-700">
        Task Summary for {date}
      </h2>

      {tasks.length === 0 ? (
        <p className="mb-4 text-gray-600">No tasks for this day.</p>
      ) : (
        <ul className="space-y-3 mb-4">
          {tasks.map((task) => (
            <li
              key={task._id}
              className={`p-3 rounded border flex items-center justify-between ${
                task.isCompleted ? "bg-green-100 border-green-300" : "bg-red-100 border-red-300"
              }`}
            >
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={() => toggleComplete(task._id, task.isCompleted)}
                  className="mr-3"
                />
                <span>
                  <strong>{task.taskName}</strong> ({task.taskType})
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}

      <p className="font-medium mb-4">
        ✅ Completed: {completedCount} / {tasks.length}
      </p>

      <button
        onClick={handleAddTaskClick}
        className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700"
      >
        Add Task
      </button>
    </div>
  );
};

export default TaskDayDetails;

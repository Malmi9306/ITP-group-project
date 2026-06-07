// TasksSummaryPage.jsx
"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import TasksSummary from "./TasksSummary";

const TasksSummaryPage = () => {
  const { date } = useParams();
  const [tasks, setTasks] = useState([]);

  // You can keep this if you want to show badges, but we will force read-only anyway.
  const allowEditByDate = useMemo(() => {
    const today = new Date();
    const selected = new Date(date);
    today.setHours(0, 0, 0, 0);
    selected.setHours(0, 0, 0, 0);
    return selected <= today;
  }, [date]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/tasks/date/${date}`);
        setTasks(res.data.tasks || []);
      } catch {
        setTasks([]);
      }
    };
    fetchTasks();
  }, [date]);

  // Force read-only on the summary route:
  const allowEdit = false;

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

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#E6F4EA' }}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Task Summary (Read-only)</h1>
          <div className="flex items-center gap-2">
            <Link
              className="px-3 py-2 rounded bg-muted hover:bg-muted/70 text-sm"
              to={`/taskdetails`}
            >
              ← Back to Add Task
            </Link>
          </div>
        </div>

        <TasksSummary
          date={date}
          tasks={tasks}
          allowEdit={allowEdit}          
          onToggleComplete={toggleComplete}
          isReadOnlyMode={true}
        />

        {/* Optional meta: show why it is read-only */}
        <p className="text-xs text-muted-foreground">
          Read-only mode is enabled on this route. Completed tasks are locked 🔒. Click on pending tasks to toggle their completion status.
        </p>
      </div>
    </div>
  );
};

export default TasksSummaryPage;

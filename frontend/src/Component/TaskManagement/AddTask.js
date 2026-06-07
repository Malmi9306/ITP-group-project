"use client"

import { useState, useEffect, useMemo } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"

import TasksSummary from "./TasksSummary"

const AddTask = () => {
  const { date } = useParams()
  const [tasks, setTasks] = useState([])
  const [isExpanded, setIsExpanded] = useState(false)

  // ✅ allow edit only for today or future dates
  const allowEdit = useMemo(() => {
    const today = new Date()
    const selected = new Date(date)
    today.setHours(0, 0, 0, 0)
    selected.setHours(0, 0, 0, 0)
    return selected >= today
  }, [date])

  const [taskData, setTaskData] = useState({
    taskName: "",
    dueDate: date,
    expectedCompletionDate: date,
    isCompleted: false,
    taskType: "Irrigation",
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/tasks/date/${date}`)
      const list = res.data.tasks || []
      setTasks(list)
      setIsExpanded(list.length === 0)
    } catch {
      setTasks([])
      setIsExpanded(true)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [date])

  const validateForm = () => {
    const newErrors = {}

    // Validate task name
    if (!taskData.taskName.trim()) {
      newErrors.taskName = "Task name is required"
    } else if (taskData.taskName.trim().length < 2) {
      newErrors.taskName = "Task name must be at least 2 characters long"
    } else if (taskData.taskName.trim().length > 100) {
      newErrors.taskName = "Task name cannot exceed 100 characters"
    } else if (!/^[a-zA-Z\s]+$/.test(taskData.taskName.trim())) {
      newErrors.taskName = "Task name is invalid - only letters and spaces are allowed"
    }

    // Validate task type
    if (!taskData.taskType) {
      newErrors.taskType = "Task type is required"
    }

    // Validate dates
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const dueDate = new Date(taskData.dueDate)
    dueDate.setHours(0, 0, 0, 0)
    
    const expectedDate = new Date(taskData.expectedCompletionDate)
    expectedDate.setHours(0, 0, 0, 0)

    if (dueDate < today) {
      newErrors.dueDate = "Cannot add tasks for past dates"
    }

    if (expectedDate < dueDate) {
      newErrors.expectedCompletionDate = "Expected completion date cannot be before due date"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    
    // Allow typing anything in task name, but validate on submit
    setTaskData({ ...taskData, [name]: value })
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    
    // Validate task name when user leaves the field
    if (name === 'taskName') {
      const newErrors = { ...errors }
      
      if (!value.trim()) {
        newErrors.taskName = "Task name is required"
      } else if (value.trim().length < 2) {
        newErrors.taskName = "Task name must be at least 2 characters long"
      } else if (value.trim().length > 100) {
        newErrors.taskName = "Task name cannot exceed 100 characters"
      } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
        newErrors.taskName = "Task name is invalid - only letters and spaces are allowed"
      } else {
        // Clear error if valid
        delete newErrors.taskName
      }
      
      setErrors(newErrors)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    try {
      const response = await axios.post("http://localhost:5000/tasks", taskData)
      console.log("Task added successfully:", response.data.message)
      
      // Show success message
      setSuccessMessage(`Task "${taskData.taskName}" added successfully!`)
      
      setTaskData((prev) => ({ ...prev, taskName: "" }))
      setErrors({})
      await fetchTasks()
      setIsExpanded(false)
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage("")
      }, 3000)
    } catch (err) {
      console.error("Failed to add task", err)
      
      if (err.response?.data?.errors) {
        // Handle validation errors from backend
        const backendErrors = {}
        err.response.data.errors.forEach(error => {
          if (error.includes("Task name")) {
            backendErrors.taskName = error
          } else if (error.includes("Task type")) {
            backendErrors.taskType = error
          } else if (error.includes("Due date")) {
            backendErrors.dueDate = error
          } else if (error.includes("Expected completion")) {
            backendErrors.expectedCompletionDate = error
          }
        })
        setErrors(backendErrors)
      } else {
        setErrors({ general: err.response?.data?.message || "Failed to add task. Please try again." })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  // ✅ Toggle complete (PUT)
  const toggleComplete = async (taskId, currentStatus) => {
    try {
      await axios.put(`http://localhost:5000/tasks/${taskId}`, {
        isCompleted: !currentStatus,
      })
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? { ...t, isCompleted: !currentStatus } : t))
      )
    } catch (err) {
      console.error("Failed to update task status", err)
    }
  }

  // ✅ Update task (PUT) — name/type etc.
  const updateTask = async (taskId, updates) => {
    try {
      const { data } = await axios.put(`http://localhost:5000/tasks/${taskId}`, updates)
      // merge optimistic result with server response fallback
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? { ...t, ...updates, ...(data?.task || {}) } : t))
      )
      return true
    } catch (err) {
      console.error("Failed to update task", err)
      return false
    }
  }

  // ✅ Delete task (DELETE)
  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${taskId}`)
      setTasks((prev) => {
        const next = prev.filter((t) => t._id !== taskId)
        if (next.length === 0) setIsExpanded(true) // open form if empty after delete
        return next
      })
      return true
    } catch (err) {
      console.error("Failed to delete task", err)
      return false
    }
  }

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#E6F4EA' }}>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Only show Add Task form for future dates */}
        {allowEdit && (
          <div className="bg-white rounded-xl shadow-lg border border-border overflow-hidden">
            <div
              className="p-6 cursor-pointer hover:bg-muted/50 transition-colors duration-200 border-b border-border"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <svg
                      className={`w-5 h-5 text-primary-foreground transition-transform duration-200 ${isExpanded ? "rotate-45" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-card-foreground">Add New Task</h2>
                    <p className="text-muted-foreground">Schedule a task for {date}</p>
                  </div>
                </div>
                <svg
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <div className={`transition-all duration-300 ease-in-out ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}>
              <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Success message */}
                  {successMessage && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <p className="text-green-600 text-sm font-medium">{successMessage}</p>
                      </div>
                    </div>
                  )}

                  {/* General error message */}
                  {errors.general && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-red-600 text-sm">{errors.general}</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label htmlFor="taskName" className="text-sm font-medium text-card-foreground">
                      Task Name *
                    </label>
                    <input
                      id="taskName"
                      type="text"
                      name="taskName"
                      placeholder="Enter task name (e.g., Water plants, Harvest crops)..."
                      value={taskData.taskName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full px-4 py-3 bg-input border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200 text-card-foreground placeholder:text-muted-foreground ${
                        errors.taskName ? "border-red-500 focus:ring-red-500" : "border-border"
                      }`}
                    />
                    {errors.taskName && (
                      <p className="text-red-500 text-xs mt-1">{errors.taskName}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="taskType" className="text-sm font-medium text-card-foreground">
                      Task Type *
                    </label>
                    <select
                      id="taskType"
                      name="taskType"
                      value={taskData.taskType}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-input border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200 text-card-foreground ${
                        errors.taskType ? "border-red-500 focus:ring-red-500" : "border-border"
                      }`}
                    >
                      <option value="Irrigation">🌊 Irrigation</option>
                      <option value="Fertilizing">🌱 Fertilizing</option>
                      <option value="Harvesting">🌾 Harvesting</option>
                      <option value="Planting">🌿 Planting</option>
                    </select>
                    {errors.taskType && (
                      <p className="text-red-500 text-xs mt-1">{errors.taskType}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#0ab435] hover:bg-[#0a8a0a] disabled:bg-gray-400 disabled:cursor-not-allowed text-primary-foreground font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
                  >
                    {isSubmitting ? "Adding Task..." : "Add Task"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Show read-only message for past dates */}
        {!allowEdit && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-yellow-800">Read-Only Mode</h2>
                <p className="text-yellow-700">This is a past date. Completed tasks are locked 🔒. You can only toggle pending tasks.</p>
              </div>
            </div>
          </div>
        )}

        <div>
          <TasksSummary
            date={date}
            tasks={tasks}
            allowEdit={allowEdit}
            onToggleComplete={toggleComplete}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
            isReadOnlyMode={!allowEdit}
          />
        </div>
      </div>
    </div>
  )
}

export default AddTask

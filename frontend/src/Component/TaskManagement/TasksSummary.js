"use client"

import { useState } from "react"

const TaskSummary = ({
  date,
  tasks = [],
  allowEdit,
  onToggleComplete,
  onUpdateTask,
  onDeleteTask,
  isReadOnlyMode = false,
}) => {
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ taskName: "", taskType: "Irrigation" })
  const [busyId, setBusyId] = useState(null)
  const [confirmId, setConfirmId] = useState(null)
  const [successMessage, setSuccessMessage] = useState("")
  const [editErrors, setEditErrors] = useState({})

  const completedCount = tasks.filter((t) => t.isCompleted).length
  const completionPercentage = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0

  const getTaskTypeIcon = (taskType) => {
    const icons = { Irrigation: "🌊", Fertilizing: "🌱", Harvesting: "🌾", Planting: "🌿" }
    return icons[taskType] || "📋"
  }

  const getTaskTypeColor = (taskType) => {
    const colors = {
      Irrigation: "bg-blue-100 text-blue-800",
      Fertilizing: "bg-green-100 text-green-800",
      Harvesting: "bg-yellow-100 text-yellow-800",
      Planting: "bg-emerald-100 text-emerald-800",
    }
    return colors[taskType] || "bg-gray-100 text-gray-800"
  }

  const startEdit = (task) => {
    setEditingId(task._id)
    setEditForm({ taskName: task.taskName, taskType: task.taskType || "Irrigation" })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditForm({ taskName: "", taskType: "Irrigation" })
    setEditErrors({})
  }

  const handleEditBlur = (e) => {
    const { value } = e.target
    
    const newErrors = { ...editErrors }
    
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
    
    setEditErrors(newErrors)
  }

  const saveEdit = async (taskId) => {
    if (!editForm.taskName.trim()) return
    
    // Check for validation errors
    if (editErrors.taskName) return
    
    setBusyId(taskId)
    const ok = await onUpdateTask(taskId, {
      taskName: editForm.taskName.trim(),
      taskType: editForm.taskType,
    })
    setBusyId(null)
    if (ok) {
      setSuccessMessage(`Task "${editForm.taskName}" updated successfully!`)
      setTimeout(() => setSuccessMessage(""), 3000)
      cancelEdit()
    }
  }

  const deleteTask = async (taskId) => {
    const ok = typeof window !== "undefined" && window.confirm("Delete this task?");
    if (!ok) return;

    setBusyId(taskId);
    try {
      await onDeleteTask(taskId);
      setSuccessMessage("Task deleted successfully!")
      setTimeout(() => setSuccessMessage(""), 3000)
      if (editingId === taskId) cancelEdit();
    } finally {
      setBusyId(null);
    }
  };


  return (
    <div className="bg-white rounded-xl shadow-lg border border-border p-8">
      {/* Success message */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-green-600 text-sm font-medium">{successMessage}</p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-secondary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-card-foreground">Task Summary</h2>
            <p className="text-muted-foreground">{date}</p>
          </div>
        </div>

        {tasks.length > 0 && (
          <div className="text-right">
            <div className="text-2xl font-bold text-card-foreground">{completionPercentage}%</div>
            <div className="text-sm text-muted-foreground">Complete</div>
          </div>
        )}
      </div>

      {tasks.length > 0 && (
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Progress</span>
            <span>
              {completedCount} of {tasks.length} tasks
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-card-foreground mb-2">No tasks scheduled</h3>
          <p className="text-muted-foreground">Add your first task for this date to get started.</p>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-6">
            {tasks.map((task) => {
              const isEditing = editingId === task._id
              return (
                <div
                  key={task._id}
                  className={`group relative overflow-hidden rounded-lg border-2 transition-all duration-200 hover:shadow-md ${
                    task.isCompleted ? "bg-green-50 border-green-200 hover:bg-green-100"
                                      : "bg-red-50 border-red-200 hover:bg-red-100"
                  } ${isReadOnlyMode && !task.isCompleted ? "cursor-pointer hover:scale-[1.02]" : ""}`}
                  onClick={isReadOnlyMode && !task.isCompleted ? () => onToggleComplete(task._id, task.isCompleted) : undefined}
                >
                  <div className="p-4">
                    <div className="flex items-start gap-4">
                      {/* complete checkbox or status indicator */}
                      <div className="flex-shrink-0 mt-1">
                        {isReadOnlyMode ? (
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center relative ${
                            task.isCompleted 
                              ? "bg-gray-600 border-gray-600 text-white" 
                              : "bg-white border-gray-300"
                          }`}>
                            {task.isCompleted && (
                              <>
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                {/* Lock icon for completed tasks */}
                                <svg className="absolute -top-1 -right-1 w-2 h-2 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                              </>
                            )}
                          </div>
                        ) : (
                        <input
                          type="checkbox"
                          checked={task.isCompleted}
                          onChange={async () => {
                            await onToggleComplete(task._id, task.isCompleted)
                            setSuccessMessage(`Task "${task.taskName}" marked as ${!task.isCompleted ? 'completed' : 'pending'}!`)
                            setTimeout(() => setSuccessMessage(""), 3000)
                          }}
                          disabled={!allowEdit || isEditing || busyId === task._id}
                          className="w-5 h-5 text-primary bg-input border-border rounded focus:ring-ring focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                        )}
                      </div>

                      {/* content */}
                      <div className="flex-grow min-w-0">
                        {!isEditing ? (
                          <>
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className={`font-semibold text-lg ${task.isCompleted ? "line-through text-green-600" : "text-gray-900"}`}>
                                {task.taskName}
                              </h3>
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getTaskTypeColor(task.taskType)}`}>
                                <span>{getTaskTypeIcon(task.taskType)}</span>
                                {task.taskType}
                              </span>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {task.expectedCompletionDate ? `Expected: ${new Date(task.expectedCompletionDate).toLocaleDateString()}` : ""}
                            </div>
                          </>
                        ) : (
                          // edit form (inline)
                          <div className="grid gap-3 md:grid-cols-2">
                            <div className="space-y-1">
                              <label className="text-xs text-muted-foreground">Task Name</label>
                              <input
                                type="text"
                                value={editForm.taskName}
                                onChange={(e) => setEditForm((f) => ({ ...f, taskName: e.target.value }))}
                                onBlur={handleEditBlur}
                                className={`w-full px-3 py-2 bg-input border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring ${
                                  editErrors.taskName ? "border-red-500 focus:ring-red-500" : "border-border"
                                }`}
                              />
                              {editErrors.taskName && (
                                <p className="text-red-500 text-xs mt-1">{editErrors.taskName}</p>
                              )}
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs text-muted-foreground">Task Type</label>
                              <select
                                value={editForm.taskType}
                                onChange={(e) => setEditForm((f) => ({ ...f, taskType: e.target.value }))}
                                className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                              >
                                <option value="Irrigation">Irrigation</option>
                                <option value="Fertilizing">Fertilizing</option>
                                <option value="Harvesting">Harvesting</option>
                                <option value="Planting">Planting</option>
                              </select>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* status + actions */}
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <div className={`flex items-center gap-2 text-sm font-medium ${
                          task.isCompleted ? "text-green-600" : "text-red-600"
                        }`}>
                          <div className={`w-3 h-3 rounded-full ${
                            task.isCompleted ? "bg-green-600" : "bg-red-600"
                          }`}></div>
                          {task.isCompleted ? "Completed" : "Pending"}
                        </div>

                        {/* actions */}
                        {!isReadOnlyMode && allowEdit ? (
                          !isEditing ? (
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => startEdit(task)}
                                className="px-3 py-1 text-xs rounded bg-green-500 hover:bg-green-600 text-white font-medium"
                                disabled={busyId === task._id}
                              >
                                Edit
                              </button>
                              {confirmId !== task._id ? (
                                <button
                                  type="button"
                                  onClick={() => setConfirmId(task._id)}
                                  className="px-3 py-1 text-xs rounded bg-red-500 hover:bg-red-600 text-white font-medium disabled:opacity-50"
                                  disabled={busyId === task._id}
                                >
                                  Delete
                                </button>
                              ) : (
                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      setBusyId(task._id);
                                      await onDeleteTask(task._id);
                                      setBusyId(null);
                                      setConfirmId(null);
                                      if (editingId === task._id) cancelEdit();
                                    }}
                                    className="px-3 py-1 text-xs rounded bg-red-500 hover:bg-red-600 text-white font-medium"
                                  >
                                    Yes
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmId(null)}
                                    className="px-3 py-1 text-xs rounded bg-blue-500 hover:bg-blue-600 text-white font-medium"
                                    disabled={busyId === task._id}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              )}

                            </div>
                          ) : (
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => saveEdit(task._id)}
                                className="px-3 py-1 text-xs rounded bg-green-500 hover:bg-green-600 text-white font-medium disabled:opacity-50"
                                disabled={busyId === task._id || !editForm.taskName.trim() || editErrors.taskName}
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={cancelEdit}
                                className="px-3 py-1 text-xs rounded bg-blue-500 hover:bg-blue-600 text-white font-medium"
                                disabled={busyId === task._id}
                              >
                                Cancel
                              </button>
                            </div>
                          )
                        ) : null}
                      </div>
                    </div>
                  </div>

                  {task.isCompleted && (
                    <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-green-500">
                      <svg className="absolute -top-4 -right-1 w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {isReadOnlyMode && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-800">Read-only Mode</p>
                  <p className="text-xs text-blue-600">This is a past date. Completed tasks are locked 🔒. You can only toggle pending tasks.</p>
                </div>
              </div>
            </div>
          )}
          {!allowEdit && !isReadOnlyMode && (
            <div className="bg-muted border border-border rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-card-foreground">Read-only mode</p>
                  <p className="text-xs text-muted-foreground">You can only modify tasks for today or previous days.</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default TaskSummary

import { useState } from "react";
import Kcolumn from "./Kcolumn";
import Kmodal from "./modal";
import { useKanban } from "./hooks/useKanban";
import "./Kboard.css";

//column types
const columns = [
  { key: "todo", title: "To Do" },
  { key: "progress", title: "In Progress" },
  { key: "done", title: "Done" },
];

export default function KBoard() {
    //consolidated customized hook for all the actions
  const {
    data,
    selectedTasks,
    moveTask,
    toggleSelect,
    deleteSelected,
    saveTask,
  } = useKanban();

  const [modalOpen, setModalOpen] = useState(false);
  const [activeColumn, setActiveColumn] = useState("todo");
  const [editingTask, setEditingTask] = useState(null);

  // Add new task
  const addTask = (colKey) => {
    setActiveColumn(colKey);
    setEditingTask(null);
    setModalOpen(true);
  };

  // Edit selected task
  const editTask = () => {
    if (selectedTasks.size !== 1) {
      alert("Select exactly one task to edit");
      return;
    }

    const taskId = [...selectedTasks][0];

    for (const col of columns) {
      const task = data[col.key].find((t) => t.id === taskId);
      if (task) {
        setActiveColumn(col.key);
        setEditingTask(task);
        setModalOpen(true);
        return;
      }
    }
  };

  // Save task from modal
  const handleSaveTask = (task) => {
    saveTask(task, activeColumn, editingTask);
    setModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="app">
      <h1 className="app-title">Kanban Board</h1>

      {/* Header actions */}
      <div className="board-actions" style={{ marginBottom: 12 }}>
  <button
    className="icon-btn"
    onClick={() => addTask("todo")}
    aria-label="Add Task"
    title="Add Task"
  >
    ＋
  </button>

  <button
    className="icon-btn"
    onClick={editTask}
    aria-label="Edit Task"
    title="Edit Task"
  >
    ✏️
  </button>

  <button
    className="icon-btn"
    onClick={deleteSelected}
    aria-label="Delete Task"
    title="Delete Task"
  >
    🗑
  </button>
</div>


      <div className="kanban-grid">
        {columns.map((col) => (
          <Kcolumn
            key={col.key}
            column={col}
            tasks={data[col.key]}
            selectedTasks={selectedTasks}
            onSelect={toggleSelect}
            onMove={moveTask}
          />
        ))}
      </div>

      <Kmodal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
        initialData={editingTask}
      />
    </div>
  );
}

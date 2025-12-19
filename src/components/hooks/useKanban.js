import { useEffect, useState } from "react";
import { normalizeData } from "../utils/normalizeData";


//data structure
const initialData = {
  todo: [],
  progress: [],
  done: [],
};

//workflow of the data
const workflow = {
  todo: ["progress"],
  progress: ["todo", "done"],
  done: ["progress"],
};

export const useKanban = () => {
    // checking data in localStorage ,getting it and formatting the rowdata thru normalize componant and setting it in "data"
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("kanban-data");
    return saved ? normalizeData(JSON.parse(saved)) : initialData;
  });

//  This is for checking the selected tasks for edit/delete
  const [selectedTasks, setSelectedTasks] = useState(new Set());

  //whenever data changes the localStore getting updated
  useEffect(() => {
    localStorage.setItem("kanban-data", JSON.stringify(data));
  }, [data]);

//   this helps to movetask between the columns and updating the state
  const moveTask = (task, from, to) => {
    if (!workflow[from].includes(to)) return;

    setData(prev => ({
      ...prev,
      [from]: prev[from].filter(t => t.id !== task.id),
      [to]: [...prev[to], task],
    }));
  };

  //updates the selected tasks for edit/delete onChange
  const toggleSelect = (id) => {
    setSelectedTasks(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

//   delete function
  const deleteSelected = () => {
    setData(prev => ({
      ...prev,
      todo: prev.todo.filter(t => !selectedTasks.has(t.id)),
    }));
    setSelectedTasks(new Set());
  };

//   save function
  const saveTask = (task, column, editingTask) => {
    setData(prev => ({
      ...prev,
      [column]: editingTask
        ? prev[column].map(t => t.id === task.id ? task : t)
        : [...prev[column], {
            ...task,
            id: Date.now(),
            toc: new Date().toISOString(),
          }],
    }));
  };

  return {
    data,
    selectedTasks,
    moveTask,
    toggleSelect,
    deleteSelected,
    saveTask,
  };
};

import TaskCard from "./TaskCard";

export default function Kcolumn({
  column,
  tasks,
  selectedTasks,
  onSelect,
  onMove,
}) {
  return (
    <section className="kanban-column">
      <header className="column-header">
        <h2>{column.title}</h2>
      </header>

      <div className="tasks">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            columnKey={column.key}
            isSelected={selectedTasks.has(task.id)}
            onSelect={() => onSelect(task.id)}
            onMoveLeft={() =>
              onMove(
                task,
                column.key,
                column.key === "done" ? "progress" : "todo"
              )
            }
            onMoveRight={() =>
              onMove(
                task,
                column.key,
                column.key === "todo" ? "progress" : "done"
              )
            }
          />
        ))}
      </div>
    </section>
  );
}

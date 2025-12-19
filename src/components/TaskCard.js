export default function TaskCard({
  task,
  columnKey,
  isSelected,
  onSelect,
  onMoveLeft,
  onMoveRight,
}) {
  return (
    <div className="task-card">
      <div className="task-content">

        {/* LEFT ARROW */}
        {columnKey !== "todo" && (
          <button className="arrow left" onClick={onMoveLeft}>
            ❮
          </button>
        )}

        <div className="task-body">
          {columnKey === "todo" && (
            <input
              type="checkbox"
              className="todo-checkbox"
              checked={isSelected}
              onChange={onSelect}
            />
          )}

          <strong>{task.title}</strong>
          <p>{task.desc}</p>

          <small className="task-date">
            {new Date(task.toc).toLocaleString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </small>
        </div>

        {/* RIGHT ARROW */}
        {columnKey !== "done" && (
          <button className="arrow right" onClick={onMoveRight}>
            ❯
          </button>
        )}

      </div>
    </div>
  );
}

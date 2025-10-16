import "./TaskCard.css";
import Badge from "../badge/Badge";
import DateContainer from "../date-container/DateContainer";

function TaskCard({
  id,
  name,
  status,
  dueDate,
  completed,
  onToggleCompleted,
  onDeleteTask,
  onEditTask,
}) {
  return (
    <div className={`card-wrapper ${completed ? "completed" : ""}`}>
      <div className="card-header">
        <p className="task-id">{id}</p>
        <Badge status={status} />
      </div>
      <div className="card-content">
        <p>{name}</p>
      </div>

      <div className="card-footer">
        <DateContainer date={dueDate} />

        <div className="footer-buttons">
          <label className="completed-label">
            <input
              type="checkbox"
              checked={completed}
              onChange={() => onToggleCompleted(id)}
            />
            Completed
          </label>

          <button className="edit-btn" onClick={() => onEditTask(id)}>
            Edit
          </button>
          <button className="delete-btn" onClick={() => onDeleteTask(id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;

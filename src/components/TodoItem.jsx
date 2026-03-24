import { format } from 'date-fns'

export default function TodoItem({ task, onDelete, onToggle }) {
  return (
    <li style={{ marginBottom: 10 }}>
      <span
        onClick={() => onToggle(task.id)}
        style={{
          textDecoration: task.done ? "line-through" : "none",
          cursor: "pointer",
          marginRight: 10
        }}
      >
        {task.text}
      </span>

      <small style={{ marginRight: 10 }}>
        {format(task.time, "HH:mm:ss")}
      </small>

      <button onClick={() => onDelete(task.id)}>
        X
      </button>
    </li>
  )
}
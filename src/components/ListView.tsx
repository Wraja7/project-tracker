import { useState } from "react";
import { useTaskStore } from "../store/useTaskStore";

export default function ListView() {
  const { tasks, updateTaskStatus } = useTaskStore();
  const [sortKey, setSortKey] = useState("title");

  const sorted = [...tasks].sort((a, b) =>
    a[sortKey as keyof typeof a]
      .toString()
      .localeCompare(b[sortKey as keyof typeof b].toString())
  );

  return (
    <table className="w-full border">
      <thead>
        <tr>
          {["title", "priority", "dueDate"].map((key) => (
            <th
              key={key}
              onClick={() => setSortKey(key)}
              className="cursor-pointer border p-2"
            >
              {key}
            </th>
          ))}
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {sorted.map((task) => (
          <tr key={task.id} className="border">
            <td className="p-2">{task.title}</td>
            <td>{task.priority}</td>
            <td>{new Date(task.dueDate).toDateString()}</td>
            <td>
              <select
                value={task.status}
                onChange={(e) =>
                  updateTaskStatus(task.id, e.target.value)
                }
              >
                <option>To Do</option>
                <option>In Progress</option>
                <option>In Review</option>
                <option>Done</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
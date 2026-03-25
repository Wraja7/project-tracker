import type { Task } from "../store/useTaskStore";

export default function TaskCard({ task }: { task: Task }) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("taskId", task.id);
      }}
      className="bg-white p-3 rounded shadow mb-2 cursor-grab"
    >
      <h3 className="font-semibold">{task.title}</h3>
      <p className="text-sm">Priority: {task.priority}</p>
      <p className="text-xs text-gray-500">
        {new Date(task.dueDate).toDateString()}
      </p>
      <div className="text-xs bg-gray-200 inline-block px-2 py-1 rounded mt-1">
        {task.assignee}
      </div>
    </div>
  );
}
import { useTaskStore } from "../store/useTaskStore";
import TaskCard from "./TaskCard";

const columns = ["To Do", "In Progress", "In Review", "Done"];

export default function Kanban() {
  const { tasks, updateTaskStatus } = useTaskStore();

  return (
    <div className="grid grid-cols-4 gap-4">
      {columns.map((col) => (
        <div
          key={col}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            const id = e.dataTransfer.getData("taskId");
            updateTaskStatus(id, col);
          }}
          className="bg-gray-100 p-3 rounded min-h-[400px]"
        >
          <h2 className="font-bold mb-2">
            {col} ({tasks.filter((t) => t.status === col).length})
          </h2>

          {tasks
            .filter((t) => t.status === col)
            .map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
        </div>
      ))}
    </div>
  );
}
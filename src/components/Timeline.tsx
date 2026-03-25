import { useTaskStore } from "../store/useTaskStore";

export default function Timeline() {
  const { tasks } = useTaskStore();

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-4 w-[1200px]">
        {tasks.slice(0, 20).map((task) => (
          <div
            key={task.id}
            className="bg-blue-400 text-white p-2 rounded w-40"
          >
            {task.title}
          </div>
        ))}
      </div>
    </div>
  );
}
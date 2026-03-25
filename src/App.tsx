import { useEffect, useState } from "react";
import { generateTasks } from "./data/generateTasks";
import { useTaskStore } from "./store/useTaskStore";
import Kanban from "./components/Kanban";
import ListView from "./components/ListView";
import Timeline from "./components/Timeline";

export default function App() {
  const { setTasks } = useTaskStore();
  const [view, setView] = useState("kanban");

  useEffect(() => {
    setTasks(generateTasks(200));
  }, []);

  return (
    <div className="p-5">
      <div className="flex gap-4 mb-4">
        <button onClick={() => setView("kanban")}>Kanban</button>
        <button onClick={() => setView("list")}>List</button>
        <button onClick={() => setView("timeline")}>
          Timeline
        </button>
      </div>

      {view === "kanban" && <Kanban />}
      {view === "list" && <ListView />}
      {view === "timeline" && <Timeline />}
    </div>
  );
}
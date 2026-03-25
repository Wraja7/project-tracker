export const generateTasks = (n = 100) => {
  const statuses = ["To Do", "In Progress", "In Review", "Done"];
  const priorities = ["Low", "Medium", "High", "Critical"];

  return Array.from({ length: n }, (_, i) => ({
    id: i.toString(),
    title: `Task ${i + 1}`,
    status: statuses[Math.floor(Math.random() * 4)],
    priority: priorities[Math.floor(Math.random() * 4)],
    dueDate: new Date(
      Date.now() + Math.random() * 10 * 86400000
    ).toISOString(),
    assignee: ["A", "B", "C", "D"][Math.floor(Math.random() * 4)],
  }));
};
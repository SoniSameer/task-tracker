export type Task = { id: number; title: string };

export function addTask(tasks: Task[], title: string): Task[] {
  const trimmed = title.trim();
  if (!trimmed) return tasks;
  const id = Math.max(0, ...tasks.map((t) => t.id)) + 1;
  return [...tasks, { id, title: trimmed }];
}

export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter((t) => t.id !== id);
}
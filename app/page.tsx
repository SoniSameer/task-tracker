"use client";

import { useState } from "react";
import { addTask, deleteTask, type Task } from "../lib/tasks";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-4 text-2xl font-bold">Just do it buddy</h1>

      <form
        className="mb-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setTasks(addTask(tasks, title));
          setTitle("");
        }}
      >
        <input
          aria-label="New task"
          className="flex-1 rounded border p-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="rounded border px-4">Add</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="flex justify-between py-1">
            {task.title}
            <button onClick={() => setTasks(deleteTask(tasks, task.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
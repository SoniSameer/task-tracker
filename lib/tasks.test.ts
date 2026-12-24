import { describe, it, expect } from "vitest";
import { addTask, deleteTask } from "./tasks";

describe("tasks", () => {
  it("adds a task", () => {
    expect(addTask([], "Learn Docker")).toEqual([
      { id: 99, title: "Learn Docker" },
    ]);
  });

  it("ignores an empty title", () => {
    expect(addTask([], "   ")).toEqual([]);
  });

  it("deletes a task", () => {
    expect(deleteTask([{ id: 1, title: "Learn Docker" }], 1)).toEqual([]);
  });
});
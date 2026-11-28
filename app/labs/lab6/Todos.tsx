"use client";

import { useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";
import * as client from "./client";
import type { Todo } from "./client";

export default function Lab6Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [message, setMessage] = useState("");
  const run = async (action: () => Promise<void>) => {
    try {
      await action();
    } catch (error) {
      setMessage(
        axios.isAxiosError(error)
          ? (error.response?.data?.message ?? error.message)
          : "Request failed",
      );
    }
  };
  const findAll = () =>
    run(async () => {
      const all = await client.findAllTodos();
      setTodos(all);
      setMessage(`Found ${all.length} todos`);
    });
  const findCompleted = () =>
    run(async () => {
      const completed = await client.findCompletedTodos();
      setTodos(completed);
      setMessage(`Found ${completed.length} completed todos`);
    });
  const create = () =>
    run(async () => {
      const created = await client.createTodo({ title, completed: false });
      setTodos([...todos, created]);
      setMessage(`Created "${created.title}"`);
    });
  const toggle = (todo: Todo) =>
    run(async () => {
      const updated = await client.updateTodo({
        ...todo,
        completed: !todo.completed,
      });
      setTodos(todos.map((t) => (t._id === updated._id ? updated : t)));
      setMessage(`Updated "${updated.title}"`);
    });
  const remove = (todo: Todo) =>
    run(async () => {
      await client.deleteTodo(todo._id);
      setTodos(todos.filter((t) => t._id !== todo._id));
      setMessage(`Deleted "${todo.title}"`);
    });
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-lab6-fetch-todos"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={findAll}
        >
          Find all
        </button>
        <button
          type="button"
          id="wd-lab6-fetch-completed"
          className="rounded bg-neutral-600 px-3 py-1.5 text-sm text-white"
          onClick={findCompleted}
        >
          Find completed
        </button>
        <button
          type="button"
          id="wd-lab6-create-todo"
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
          onClick={create}
        >
          Create
        </button>
      </div>
      <input
        id="wd-lab6-todo-title"
        className="mb-2 w-full max-w-lg rounded border border-neutral-300 px-2 py-1"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <p id="wd-lab6-todo-message">{message}</p>
      <ul className="m-0 max-w-lg list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="mb-1 flex items-center justify-between gap-2 rounded border border-neutral-200 px-3 py-1"
          >
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="wd-lab6-todo-completed"
                checked={todo.completed}
                onChange={() => toggle(todo)}
              />
              <span className={todo.completed ? "line-through" : ""}>
                {todo.title}
              </span>
            </label>
            <FaTrash
              onClick={() => remove(todo)}
              className="wd-lab6-delete-todo cursor-pointer text-red-600"
            />
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}

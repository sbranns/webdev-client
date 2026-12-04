"use client";

import { useEffect, useState } from "react";
import Todo from "./Todo";
import * as client from "./client";

type TodoItem = {
  _id: string;
  title: string;
  completed: boolean;
};

export default function Todos() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [newTitle, setNewTitle] = useState("");

  const fetchTodos = async () => {
    const result = await client.fetchTodos();
    setTodos(result);
  };

  const fetchCompletedTodos = async () => {
    const result = await client.fetchCompletedTodos();
    setTodos(result);
  };

  const createTodo = async () => {
    if (!newTitle.trim()) return;

    const todo = await client.createTodo({
      title: newTitle,
      completed: false,
    });

    setTodos((previous) => [...previous, todo]);
    setNewTitle("");
  };

  useEffect(() => {
    const loadTodos = async () => {
      const result = await client.fetchTodos();
      setTodos(result);
    };

    loadTodos();
  }, []);

  return (
    <div>
      <h2>Lab 6 Todos (Mongoose CRUD)</h2>

      <input
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
        placeholder="Todo title"
      />

      <button onClick={createTodo}>Create</button>

      <button onClick={fetchTodos}>Find all</button>

      <button onClick={fetchCompletedTodos}>Find completed</button>

      <ol>
        {todos.map((todo) => (
          <Todo
            key={todo._id}
            _id={todo._id}
            title={todo.title}
            completed={todo.completed}
            onRefresh={fetchTodos}
          />
        ))}
      </ol>
    </div>
  );
}

"use client";

import { useState } from "react";
import * as client from "./client";

type TodoProps = {
  _id: string;
  title: string;
  completed: boolean;
  onRefresh: () => void;
};

export default function Todo({ _id, title, completed, onRefresh }: TodoProps) {
  const [isCompleted, setIsCompleted] = useState(completed);
  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(title);

  const onChecked = async (newCompleted: boolean) => {
    setIsCompleted(newCompleted);

    await client.updateTodo({
      _id,
      title: newTitle,
      completed: newCompleted,
    });

    onRefresh();
  };

  const updateName = async () => {
    await client.updateTodo({
      _id,
      title: newTitle,
      completed: isCompleted,
    });

    setEditing(false);
    onRefresh();
  };

  const deleteTodo = async () => {
    await client.deleteTodo(_id);
    onRefresh();
  };

  return (
    <li>
      {editing ? (
        <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
      ) : (
        <span>{newTitle}</span>
      )}

      <input
        type="checkbox"
        checked={isCompleted}
        onChange={(e) => onChecked(e.target.checked)}
      />

      {editing ? (
        <button onClick={updateName}>Save</button>
      ) : (
        <button onClick={() => setEditing(true)}>Edit</button>
      )}

      <button onClick={deleteTodo}>Delete</button>
    </li>
  );
}

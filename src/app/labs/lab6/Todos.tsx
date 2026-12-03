"use client";
import { useEffect, useState } from "react";
import Todo from "./Todo";
import * as client from "./client";

type Todo = {
    _id: string,
    name: string,
    completed: boolean
}

export default function Todos() {
    const [todos, setTodos] = useState<Todo[]>([]);

    const [newName, setNewName] = useState<string>("");

    async function fetchTodos() {
        const todos = await client.fetchTodos();
        setTodos(todos);
    }

    async function fetchCompletedTodos() {
        const todos = await client.fetchCompletedTodos();
        setTodos(todos);
    }

    async function createTodo() {
        const todo = await client.createTodo({name: newName, completed: false});
    }

    useEffect(() => {
        fetchTodos();
    }, []);

    return (
        <div>
            <h1>Lab 6 todos (Mongoose CRUD)</h1>
            <input value={newName} onChange={(e) => setNewName(e.target.value)}/><button onClick={createTodo}>Create</button>
            <button onClick={fetchTodos}>Final all</button><button onClick={fetchCompletedTodos}>Find completed</button>

            <ol>
                {todos.map((t: Todo) =>
                <Todo key={t._id} id={t._id} name={t.name} completed={t.completed} /> 
                )}
            </ol>
        </div>
    );
}
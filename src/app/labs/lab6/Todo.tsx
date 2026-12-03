import { useState } from "react";
import * as client from "./client";

export default function Todo(todo: {id: string, name: string, completed: boolean}) {
    const [completed, setCompleted] = useState(todo.completed);
    const [editing, setEditing] = useState(false);
    const [newName, setNewName] = useState(todo.name);

    function toggleEditing() {
        setEditing(!editing);
    }

    async function onChecked(newCompleted: boolean) {
        setCompleted(newCompleted);
        await client.updateTodo({id: todo.id, name: newName, completed: newCompleted});
    }

    async function deleteTodo() {
        await client.deleteTodo({id: todo.id});
        
    }

    async function updateName() {
	await client.updateTodo({
		id: todo.id,
		name: newName,
		completed: completed
	});

	setEditing(false);
}
    
    return (
        <li>
            {editing ? (<input value={newName} onChange={(e) => setNewName(e.target.value)}/>) : (<p>{newName}</p>)}
            <input type="checkbox" checked={completed} onChange={(e) => onChecked(e.target.checked)} />
            {editing ? <button onClick={updateName}>Save</button> : <button onClick={toggleEditing}>Edit</button>}
            <button onClick={deleteTodo}>Delete</button>
            
        </li>
    )
}
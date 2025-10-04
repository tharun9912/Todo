import React, { useState } from 'react';
import axios from "axios";

const TodoForm = () => {
    const [title,setTitle] = useState("");

    const addTodo = (e) => {
        e.preventDefault()
        axios.post("http://127.0.0.1:8000/api/todos/",{title,completed:false})
        .then(res => {
            setTitle("");
            window.location.reload();
        });
    };
  return (
    <div>
        <form onSubmit={addTodo}>
            <input
            type="text"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            placeholder='Add a new task'
            />
            <button type="submit">Add</button>
        </form>
    </div>
  )
}

export default TodoForm;
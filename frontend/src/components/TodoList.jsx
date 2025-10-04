import React, { useEffect, useState } from 'react';
import axios from "axios";

const TodoList = () => {
    const [todos,setTodos] = useState([]);
    
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/todos/")
        .then(res => setTodos(res.data))
        .catch(err => console.log(err))
    },[]);

    const toggleTodo = (id, completed) => {
    axios.put(`http://127.0.0.1:8000/api/todos/${id}/`, { completed: !completed })
      .then(res => {
        setTodos(todos.map(todo =>
          todo.id === id ? res.data : todo
        ));
      });
  };

  return (
    <div>
            <ul>
                {
                    todos.map(todo => (
                        <li key={todo.id}>
                            <span style={{textDecoration:todo.completed?"line-through":""}}>{todo.title}</span>
                            <button onClick={()=> toggleTodo(todo.id,todo.completed)}>
                                    {todo.completed?"undo":"complete"}
                            </button>
                        </li>
                    ))
                }
            </ul>
    </div>
  )
}

export default TodoList;
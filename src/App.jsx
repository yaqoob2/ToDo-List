import { useState } from 'react'
import TodoInput from './TodoInput'
import TodoItem from './TodoItem'
import './App.css'

function App() {
  const [todos, setTodos] = useState([]);

  //Add todo

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
    };
    setTodos((prev)=>[...prev, newTodo]);
  };

  //delete todo

  const deleteTodo= (id) => {
    setTodos((prev)=> prev.filter((todo)=>todo.id!==id));
  };

  return (
    <>
    <div>
      <h1>Todo List</h1>


      <TodoInput onAdd={addTodo}/>

      <ul>
        {todos.map((todo)=>(
          <TodoItem key={todo.id} todo={todo} onDelete={deleteTodo} />

        ))}
      </ul>
      <p>total tasks: {todos.length}</p>
      </div> 
    </>
  );
};

export default App

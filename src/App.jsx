import { useState, useEffect } from 'react'
import './App.css'
import { CreateTodo } from './components/CreateTodo'
import { Todos } from './components/Todos'

function App() {

  const [todos, setTodos] = useState(() => {
    const oldTodos = localStorage.getItem("todos");
    return oldTodos ? JSON.parse(oldTodos) : []
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    
      <div>
        <h1 style={{textAlign: "center"}}>ToDo-List</h1>
  <CreateTodo todos={todos} setTodos={setTodos} /> <br />
  <Todos todos={todos} setTodos={setTodos} />
      </div>
      
  )
}





export default App

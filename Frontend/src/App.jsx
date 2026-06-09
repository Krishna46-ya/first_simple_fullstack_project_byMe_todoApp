import { useState } from 'react'
import './App.css'
import { CreateTodo } from './components/CreateTodo'
import { Todos } from './components/Todos'
import { useEffect } from 'react'

function App() {
  const [todos, setTodos] = useState([]);
  const [change ,setchange] = useState(1)

  useEffect(() => {
    fetch("http://localhost:3000/todos")
      .then(async function (res) {
        const json = await res.json();
        setTodos(json.todos);
      })
  }, [change])
console.log(change)
  return (
    <div>
      <CreateTodo setchange={setchange} ></CreateTodo>
      <Todos todos={todos} setchange={setchange}></Todos>
    </div>
  )
}

export default App

import React from 'react'
import './App.css'
import Counter from "./components/Counter"
import TodoList from "./components/TodoList"
import UserData from "./components/UserData"


const App = () => {

  return (
    <div>
      <Counter />
      <TodoList />
      <UserData />
    </div>
  )
}

export default App

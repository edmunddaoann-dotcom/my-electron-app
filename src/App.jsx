import { useState, useEffect } from 'react'
import TodoList from './components/TodoList'

import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [task, setTask] = useState("")

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (!task.trim()) return

    const newTask = {
      id: Date.now(),
      text: task,
      time: new Date(),
      done: false
    }

    setTasks([...tasks, newTask])
    setTask("")
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const toggleDone = (id) => {
    setTasks(
      tasks.map(t =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    )
  }

  const doneCount = tasks.filter(t => t.done).length

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="hero" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div>
          <h1>Electron + React Todo App</h1>
          <p>Assignment Project - SWE40006</p>
        </div>

        <button
          className="counter"
          onClick={() => setCount(count + 1)}
        >
          Click Count: {count}
        </button>
      </section>

      <section style={{ padding: 20 }}>
        <h2>My Tasks</h2>

        <p>
          Completed: {doneCount} / {tasks.length}
        </p>

        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
        />

        <button onClick={addTask}>Add</button>

        <TodoList
          tasks={tasks}
          onDelete={deleteTask}
          onToggle={toggleDone}
        />
      </section>

      <div className="ticks"></div>
    </>
  )
}

export default App
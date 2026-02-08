import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  // Load tasks from LocalStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tasks')) || []
    setTasks(saved)
  }, [])

  // Save tasks to LocalStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (newTask.trim() === '') return
    setTasks([...tasks, { text: newTask, done: false }])
    setNewTask('')
  }

  const toggleTask = index => {
    const updated = [...tasks]
    updated[index].done = !updated[index].done
    setTasks(updated)
  }

  const deleteTask = index => {
    const updated = [...tasks]
    updated.splice(index, 1)
    setTasks(updated)
  }

  return (
    <div className="container">
      <h1>Task Tracker App</h1>
      <div className="input-group">
        <input
          type="text"
          placeholder="New task..."
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map((task, i) => (
          <li key={i} className={task.done ? 'done' : ''}>
            <span onClick={() => toggleTask(i)}>{task.text}</span>
            <button onClick={() => deleteTask(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App

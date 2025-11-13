import './App.css'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Row from './components/Row.jsx'

const url = 'http://localhost:3001'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  useEffect(() => {
    axios.get(url).then(res => setTasks(res.data))
  }, [])

  const addTask = (e) => {
    e.preventDefault()
    if (!newTask.trim()) return
    axios.post(url + '/create', { description: newTask })
      .then(res => {
        setTasks([...tasks, res.data])
        setNewTask('')
      })
  }

  const deleteTask = (id) => {
    axios.delete(url + '/delete/' + id)
      .then(() => setTasks(tasks.filter(t => t.id !== id)))
  }

  return (
    <div id="container">
      <h3>Todos</h3>
      <form onSubmit={addTask}>
        <input
          placeholder="Add new task"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
        />
      </form>
      <ul>
        {tasks.map(item => (
          <Row key={item.id} item={item} deleteTask={deleteTask} />
        ))}
      </ul>
    </div>
  )
}

export default App

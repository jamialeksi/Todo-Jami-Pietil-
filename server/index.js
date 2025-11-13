import express from 'express'
import cors from 'cors'
import pkg from 'pg'
const { Pool } = pkg

const port = 3001
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

const openDb = () => {
  const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'todo25',
    password: 'jami1998',
    port: 5432
  })
  return pool
}

app.get('/', (req, res) => {
  const pool = openDb()
  pool.query('SELECT * FROM task', (err, result) => {
    if (err) return res.status(500).json({ error: err.message })
    res.status(200).json(result.rows)
  })
})

app.post('/create', (req, res) => {
  const pool = openDb()
  const { description } = req.body
  if (!description) return res.status(400).json({ error: 'Task is required' })

  pool.query(
    'insert into task (description) values ($1) returning *',
    [description],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message })
      res.status(201).json(result.rows[0])
    }
  )
})

app.delete('/delete/:id', (req, res) => {
  const pool = openDb()
  const { id } = req.params
  pool.query('delete from task where id=$1', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message })
    if (result.rowCount === 0)
      return res.status(404).json({ error: 'Task not found' })
    res.status(200).json({ id })
  })
})

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})

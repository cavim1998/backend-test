import express from "express";

const PORT = 8000

const app = express()

app.use(express.json()) // agar bisa menerima request body

const users = [
  { id: 1, name: 'budi' },
  { id: 2, name: 'joko' },
  { id: 3, name: 'siti' }
]

app.get('/api', (req, res) => {
  res.status(200).send('Welcome to my API')
})

app.get('/users', (req, res) => {
  res.status(200).send(users)
})

app.post('/users', (req, res) => {
  users.push({
    id: users.length + 1,
    ...req.body
  })
  res.status(200).send({ message: 'Create user success' })
})

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`)
})
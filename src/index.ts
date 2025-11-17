import express from "express";
import userRouter from './routes/userRouter'
import { errorMiddleware } from "./middlewares/errorMiddleware";

const PORT = 8000

const app = express()

app.use(express.json()) // agar bisa menerima request body

app.get('/api', (req, res) => {
  res.status(200).send('Welcome to my API')
})

app.use('/users', userRouter)

app.use(errorMiddleware)

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`)
})
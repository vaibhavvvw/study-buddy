
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

// Test route
app.get('/', (req, res) => {
  res.send('StudyBuddy Backend is running!')
})

// API health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'StudyBuddy API is working!'
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`StudyBuddy server running at http://localhost:${PORT}`)
})

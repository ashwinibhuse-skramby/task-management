const express = require('express')
const cors = require('cors')
require('dotenv').config()
const connectDB = require('./db')
const taskRoutes = require('./routes/taskRoute')

const app = express()

connectDB()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static('uploads'))

app.use('/api/tasks', taskRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Task service running on port ${PORT}`))

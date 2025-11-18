const express = require('express')
const cors = require('cors')
require('dotenv').config()
const connectDB = require('./db')
const authRoutes = require('./routes/userRoute')

const app = express()

connectDB()


app.use(cors())
app.use(express.json())


app.use('/api/auth', authRoutes)


const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

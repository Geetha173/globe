require('dotenv').config();
const express = require('express');
const cors = require('cors')

const authRoutes = require('./routes/authRoutes')
const tripRoutes = require('./routes/tripRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/auth', authRoutes)
app.use('/trips', tripRoutes)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`GlobeTrotter API listening on port ${PORT}`)
})

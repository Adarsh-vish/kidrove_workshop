const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const mongoose = require('mongoose')

dotenv.config()

const app = express()
const enquiryRoutes = require('./routes/enquiryRoutes')

app.use(cors())
app.use(express.json())

app.use('/api', enquiryRoutes)

const PORT = process.env.PORT || 4000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/kidrove'

mongoose
	.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
	.then(() => {
		app.listen(PORT, () => console.log(`Server listening on ${PORT}`))
	})
	.catch((err) => {
		console.error('Failed to connect to MongoDB', err)
		process.exit(1)
	})

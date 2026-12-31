require('dotenv').config()
const connnectDB = require('./config/db');
const express = require('express');
const cors = require('cors');
const authRouter = require('./routes/auth.js')

const app = express()

app.use(express.json())
app.use(cors())
connnectDB(process.env.MONGO_URI)

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'auth server is running'
    })
})

app.use('/auth', authRouter)


app.listen(process.env.PORT, () => console.log(`server running on ${process.env.PORT}`))
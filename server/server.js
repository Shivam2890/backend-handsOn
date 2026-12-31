const express = require('express')
require('dotenv').config()
const connectDB = require('./config/db')

const userRouter = require('./routers/userRouter.js')
const { errorMiddleware } = require('./middleware/errorHandler.js')


const app = express()
app.use(express.json())

//connection
connectDB(process.env.MONGO_URI)

//middleware 1
// app.use((req, res, next) => {
//     console.log("Request received:", req.method, req.url)
//     next()
// })

// //middleware 2
// app.use((req, res, next) => {
//     console.log(`second middleware`)
//     next()
// })

app.use('/api/users', userRouter)

// app.get('/error-test', (req, res, next) => {
//     const err = new Error('This is a test error')
//     next(err) //"An error occurred. Stop normal request processing and send this error to the error-handling middleware."
// })
app.use(errorMiddleware)

app.listen(process.env.PORT, () => console.log(`server running ${process.env.PORT}`))
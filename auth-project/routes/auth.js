const express = require('express')
const { signup, login } = require('../controllers/auth/user.js')
const verifyToken = require('../middleware/authMiddleware.js')

const router = express.Router()

router.post('/signup', signup)
router.post('/login', login)

//implement the middleware before access the protected routes its attaching the user info in req so that i have access of req res in the next req 
router.get('/protected', verifyToken, (req, res) => {
    res.status(200).json({ message: 'access grateddd', user: req.user })
})

module.exports = router
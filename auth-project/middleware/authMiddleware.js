require('dotenv').config()
const jwt = require('jsonwebtoken')

const verifyToken = async (req, res, next) => {
    //req.headers.authriazation comens from form which attach the token(getting from the backend(login))
    const authHeader = req.headers.authorization
    if (!authHeader) {
        return res.status(401).send({ message: 'token invalid' })
    }
    const [Bearer, token] = req.headers.authorization.split(" ")
    if (Bearer !== 'Bearer' || !token) {
        return res.status(401).send({ message: 'this is not the bearer type' })
    }
    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decode
        // console.log(req.user, 'verified user')
        next()
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' })
    }

}

module.exports = verifyToken
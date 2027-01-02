

const authorizeRole = (...args) => {
    return (req, res, next) => {
        if (args.includes(req.user.role)) { //args can be multiple
            next()
        } else {
            return res.status(403).json({ message: 'user not allowed to admin page' })
        }
    }
}
module.exports = authorizeRole
function errorMiddleware(err, req, res, next) {
    console.log(err, 'err in middleware')
    return res.status(500).json({
        message: 'Internal Server Error',
        err
    })
}

module.exports = { errorMiddleware }
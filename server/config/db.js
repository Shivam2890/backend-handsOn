const mongoose = require('mongoose');

const connectDB = async (url) => {
    try {
        await mongoose.connect(url)
        console.log('mongoDB connected successfully')
    } catch (err) {
        console.log(`connection failded : ${err.message}`)
        process.exit(1)
    }
}

module.exports = connectDB
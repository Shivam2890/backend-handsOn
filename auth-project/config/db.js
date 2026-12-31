const mongoose = require('mongoose')

async function connnectDB(url) {
    try {
        await mongoose.connect(url)
        console.log('MongoDB connected')
    } catch (err) {
        console.log(`err in mongoDB connection`)
    }
}

module.exports = connnectDB 

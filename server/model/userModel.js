const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true,
        min: 18
    }
}, { timestamps: true })

const User = mongoose.model('user', userSchema)

module.exports = User
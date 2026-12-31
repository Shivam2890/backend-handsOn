const User = require('../model/userModel.js')

async function handleGetUser(req, res, next) {
    try {
        const getAllData = await User.find()
        return res.status(200).json({ data: getAllData, message: 'all user data' })
    } catch (err) {
        next(err)
    }

}

async function handleGetUserById(req, res, next) {
    try {
        const { id } = req.params
        const user = await User.findById(id)
        if (!user) {
            return res.status(404).json({ message: `data is not found ${id}` })
        }
        return res.status(200).json({ data: user, message: `user with ${id}` })
    } catch (err) {
        next(err)
        // return res.status(500).json({ message: 'err handleGetUserById', err })
    }
}
//create
const handleCreateUser = async (req, res, next) => {

    try {
        const body = req.body
        if (!body || !body.name || !body.age) {
            return res.status(400).json({ message: 'all fleild requied' })
        }
        const user = await User.create({
            name: body.name,
            age: body.age
        })
        return res.status(201).json({ data: user, message: 'user created' })
    } catch (err) {
        next(err)
    }
}

const handleUpdateUserById = async (req, res, next) => {
    try {
        const { id } = req.params
        const body = req.body

        const user = await User.findByIdAndUpdate(id, body, { new: true, runValidators: true })

        if (!user) {
            return res.status(404).json({ message: ` ${id} user is not found` })
        }

        return res.status(200).json({ message: `${id} user updated`, data: user })

    } catch (err) {
        return res.status(400).json({ message: 'err handleUpdateUserById', err })
    }
}

const handleDeleteUserById = async (req, res, next) => {
    try {
        const { id } = req.params
        const user = await User.findByIdAndDelete(id)

        if (!user) {
            return res.status(404).json({ message: `user ${id} is not found` })
        }

        return res.status(200).json({ message: `user ${id} deleted`, user })
    } catch (err) {
        return res.status(400).json({ message: 'err handleDeleteUserById', err })
    }
}

module.exports = {
    handleGetUser,
    handleGetUserById,
    handleCreateUser,
    handleUpdateUserById,
    handleDeleteUserById
}
require('dotenv').config()
const user = require("../../models/userModel")
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const signup = async (req, res) => {
    try {
        let { name, email, password } = req.body

        if (!name.trim() || !email.trim() || !password.trim()) {
            return res.status(400).json({ message: 'all field required' })
        }
        const existEmail = await user.findOne({ email })
        if (existEmail) {
            return res.status(409).json({ message: 'user already exist' })
        }
        //hashing password and replace with the orignal
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await user.create({
            name,
            email,
            password: hashedPassword
            //by default the role will be the 'user'
        })

        return res.status(201).json({ message: 'user create', name, role: newUser.role })
    } catch (err) {
        return res.status(500).json({ message: 'err in sighup' })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email.trim() || !password.trim()) {
            return res.status(400).json({ message: 'all field required' })
        }
        const existUser = await user.findOne({ email })
        if (!existUser) {
            return res.status(404).json({ message: 'user not found' })
        }
        //checking password give me the true or false
        const isPasswordMatch = await bcrypt.compare(password, existUser.password)
        if (!isPasswordMatch) {
            return res.status(401).json({ message: 'Invalid password' })
        }

        //jwt token is genereted by login
        const token = jwt.sign(
            { email: existUser.email, id: existUser._id, role: existUser.role }, // added role in payload
            process.env.JWT_SECRET,
            { expiresIn: '3D' }
        )
        //pass the token also
        return res.status(200).json({
            message: 'user login successfull',
            name: existUser.name,
            token
        })
    } catch (err) {
        return res.status(500).json({ message: 'err in login' })
    }

}

module.exports = { signup, login }
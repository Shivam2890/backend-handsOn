//change the script and add the curdRevsion.js
const express = require('express')

const app = express()
app.use(express.json()) //* Express won't automatically parse incoming JSON request bodies.*/

let users = [
    { id: 1, name: 'shivam', age: 24 },
    { id: 2, name: 'prisans', age: 22 },
    { id: 3, name: 'kartik', age: 22 }
]

app.get('/', (req, res) => {
    res.status(200).json({ data: users, message: 'this message' })
})
app.get('/:id', (req, res) => {
    const userId = Number(req.params.id)
    const matcningData = users.find((item) => item.id === userId)
    if (!matcningData) {
        return res.status(404).json({
            message: `user not found with id ${userId}`
        })
    }
    res.status(200).json({ data: matcningData, message: 'user with id' })
})
app.post('/create', (req, res) => {
    console.log(req.body)
    const { name, age } = req.body
    if (typeof name !== 'string' ||
        !name.trim() ||
        age === undefined ||
        typeof age !== 'number' ||
        age < 18
    ) {
        return res.status(400).json({ message: 'please enter valid name or age' })
    }
    const newData = {
        id: users.length + 1,
        name,
        age
    }
    users.push(newData)

    res.status(201).json({ data: users, message: 'users is created' })
})
app.put('/update/:id', (req, res) => {
    const userId = Number(req.params.id)
    // const newData = users.map((item) => {
    //     if (item.id == userId) {
    //         item.name = req.body.name;
    //         item.age = req.body.age;
    //     }
    //     return item
    // })

    //find -> find() returns a reference to the same object
    const newData = users.find((item) => item.id === userId)
    if (!newData) {
        return res.status(400).json({
            message: `user not found with id ${userId}`
        })
    }
    newData.name = req.body.name
    newData.age = req.body.age

    res.status(200).json({ data: users, message: `users with id ${userId} updated` })
})
app.delete('/delete/:id', (req, res) => {
    const userId = Number(req.params.id)

    const userExist = users.find((item) => item.id === userId)
    if (!userExist) {
        return res.status(400).json({
            message: `user not found with id ${userId}`
        })
    }
    users = users.filter((item) => item.id !== userId)

    res.status(200).json({ data: users, message: `users with id ${userId} is deleted` })
})

app.listen(4000, () => console.log('lisiting to port 4000'))

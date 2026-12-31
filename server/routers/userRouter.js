const express = require('express')
const {
    handleGetUser,
    handleGetUserById,
    handleCreateUser,
    handleUpdateUserById,
    handleDeleteUserById } = require('../controller/userController.js')

const router = express.Router()

//rest api
router
    .route('/')
    .get(handleGetUser)
    .post(handleCreateUser)

router
    .route('/:id')
    .get(handleGetUserById)
    .put(handleUpdateUserById)
    .delete(handleDeleteUserById)


module.exports = router
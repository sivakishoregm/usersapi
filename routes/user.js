const express = require('express')
const router  = express.Router();
const { getUsers } = require('../controllers/userController');
const User = require('../models/users');

router.get('/', getUsers)

module.exports = router;
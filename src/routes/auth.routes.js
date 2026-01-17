const express = require('express');
const bcrypt = require("bcryptjs");
const pool = require("../db");
const router = express.Router();
const authcontroller = require('../controllers/auth.controller');
router.post('/register', authcontroller.register);

module.exports = router;
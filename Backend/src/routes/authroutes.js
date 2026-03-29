const express = require('express');
const authroutes = express.Router();
const usermiddleware = require('../middleware/usermiddleware');

const { register , login, logout, me } = require('../controller/auth');

authroutes.post('/register',register);
authroutes.post('/login', login);
authroutes.post('/logout', logout);
authroutes.get('/me', usermiddleware, me);

module.exports = authroutes;

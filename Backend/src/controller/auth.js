const jwt = require('jsonwebtoken');
const User = require('../models/user');
const bcrypt = require('bcrypt');
const cookie = require('cookie');

const { validateRegister, validateLogin } = require('../utils/validator')

const register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        validateRegister(name, email, password);
        const isexist = await User.findOne({ email })
        if (isexist)
            throw new Error('User already exists with this email');
        const newpassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name: name,
            email: email,
            password: newpassword
        })
        res.status(200).send('User registered successfully')
    }
    catch (err) {
        return res.status(400).json({ error: err.message, message: 'Error has come up' })
    }
}

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        validateLogin(email, password);
        const user = await User.findOne({ email: email });
        if (!user)
            throw new Error('User not found with this email');
        const ismatch = await bcrypt.compare(password, user.password);
        if (!ismatch)
            throw new Error('Invalid password');

        const token = jwt.sign({ id: user._id, role: user.role }, 'secretkey', { expiresIn: '1h' })
        res.cookie('token', token, { httpOnly: true })
        res.status(200).json({ message: 'User logged in successfully', user: { id: user._id, email: user.email, name: user.name, role: user.role } })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const logout = async (req, res) => {
    try {
        res.cookie("token", null, { expires: new Date(Date.now()) });
        res.send("Logout Out Successfully");
    }
    catch (err) {
        res.status(503).send("Error: " + err);
    }
}

const me = async (req, res) => {
    try {
        res.status(200).json({ user: { id: req.user._id, email: req.user.email, name: req.user.name, role: req.user.role } });
    } catch (err) {
        res.status(401).json({ error: "Not authenticated" });
    }
}

module.exports = { register, login, logout, me }
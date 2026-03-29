const User = require('../models/user');
const bcrypt = require('bcrypt');
const { validateRegister } = require('../utils/validator');

const addadmin = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        validateRegister(name, email, password);
        const isexist = await User.findOne({ email });
        if (isexist) throw new Error('User already exists with this email');
        
        const newpassword = await bcrypt.hash(password, 10);
        const admin = await User.create({
            name: name,
            email: email,
            password: newpassword,
            role: 'admin'
        });
        res.status(200).send('Admin created successfully');
    } catch (err) {
        return res.status(400).json({ error: err.message, message: 'Error adding admin' });
    }
};

const removeuser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findById(id);
        if (!user) throw new Error('User not found');
        
        await User.findByIdAndDelete(id);
        res.status(200).send('User removed successfully');
    } catch (err) {
        return res.status(400).json({ error: err.message, message: 'Error removing user' });
    }
};

const getallusers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.status(200).json(users);
    } catch (err) {
        return res.status(400).json({ error: err.message, message: 'Error fetching users' });
    }
};

module.exports = { addadmin, removeuser, getallusers };

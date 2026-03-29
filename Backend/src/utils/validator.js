const validator = require('validator');
const validateRegister = (name, email, password) => {
    if (!name || !email || !password) {
        throw new Error('All fields are required');
    }

    if (!validator.isEmail(email)) {
        throw new Error('Invalid email');
    }

    if (!validator.isStrongPassword(password)) {
        throw new Error('Password must be strong (8 chars, uppercase, lowercase, number, symbol)');
    }
};

const validateLogin = (email, password) => {
    if (!email || !password) {
        throw new Error('Email and password are required');
    }

    if (!validator.isEmail(email)) {
        throw new Error('Invalid email');
    }
};
module.exports = { validateRegister, validateLogin };
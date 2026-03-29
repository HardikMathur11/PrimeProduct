const jwt = require('jsonwebtoken');
const User = require('../models/user');

const usermiddleware = async (req,res,next) => {
    try{
    const token = req.cookies.token;
    if(!token)
        throw new Error('Login required');
    
    const payload = jwt.verify(token,'secretkey')
    const user = await User.findById(payload.id);
    if(!user)
        throw new Error('User not found with this id');
    req.user = user;
    next();
} catch(err)
    {      return res.status(401).json({error : err.message})
    }}
    module.exports = usermiddleware
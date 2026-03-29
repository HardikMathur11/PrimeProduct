const jwt = require('jsonwebtoken');
const User = require('../models/user');

const adminMiddleware = async(req,res,next) => {
    try{
        const{token} = req.cookies;
        if(!token)
            throw new Error("token is not present")
        const payload = jwt.verify(token , 'secretkey');
         const {id} = payload;
        if(!id)
        {
            throw new Error("Invalid token");
        }
        const result = await User.findById(id);
        if(payload.role != "admin")
            throw new Error("You are not authorized to access this");
        if(!result)
            throw new Error("User doesn't exists ")
        req.user = result;
        next();
        }
        catch(err)
        {
            res.status(401).json({error : err.message})
        }
    }

module.exports = adminMiddleware;
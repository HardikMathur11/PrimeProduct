const mongoose = require('mongoose');
const {Schema} = require('mongoose');

const userSchema = new Schema({
    name : {
        type : String
    },
    email : {
        type : String,
        unique : true
    },
    password : {
        type : String,
        min : 5 
    },
    role : {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
}
})

const User = mongoose.model('user', userSchema)
module.exports = User
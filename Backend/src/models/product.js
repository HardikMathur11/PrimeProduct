const mongoose = require('mongoose');
const {Schema} = require('mongoose');

const productSchema = new Schema({
    name : {
        type : String
    },
    description: {
        type : String,
    },
    company : {
        type : String,
        
    },
    category : {
    type: String,
    
},
    user : {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
 
}, { timestamps: true })


productSchema.index({ user: 1, createdAt: -1 });

const product = mongoose.model('product', productSchema)
module.exports = product
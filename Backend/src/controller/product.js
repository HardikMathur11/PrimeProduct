const product = require('../models/product')
const addproduct = async(req,res) => {
    const {name , description, company, category} = req.body;
    try{
        const item = await product.create({
            name,description,company,category,
            user: req.user._id
        })
        res.status(200).json({
            message: 'Product added successfully',
            product: item
        })
    }
    catch(err)
    {
        return res.status(400).json({error : err.message, message : 'Error has come up'})
    } 
}

const getmyproducts = async (req, res) => {
    try {
        const products = await product.find({ user: req.user._id }).sort({ createdAt: -1 });
        return res.status(200).json(products);
    } catch (err) {
        return res.status(400).json({ error: err.message, message: 'Error has come up' });
    }
}
const updateproduct = async (req,res) => {
    const id = req.params.id;
    try{
    const prod = await product.findById(id);
    if(!prod)
        return res.status(404).json({error : 'Product not found with this id'})
    if(prod.user.toString() !=  req.user._id.toString())
        throw new Error('You are not authorized to update this product')
    const {name , description, company, category} = req.body;
    await product.findByIdAndUpdate(id,{
        name,description,company,category
    })
    res.status(200).send('Product updated successfully')

    
}
catch(err)
{
    return res.status(400).json({error : err.message, message : 'Error has come up'})
}
}


const deleteproduct = async (req,res) => {
    const id = req.params.id;
    try{
    const prod = await product.findById(id);
    if(!prod)
        return res.status(404).json({error : 'Product not found with this id'})
    if(prod.user.toString() !=  req.user._id.toString())
        throw new Error('You are not authorized to delete this product')
    await product.findByIdAndDelete(id)
    res.status(200).send('Product deleted successfully')
}
catch(err)
{
    return res.status(400).json({error : err.message, message : 'Error has come up'})
}
}
module.exports = {addproduct,updateproduct,deleteproduct,getmyproducts}

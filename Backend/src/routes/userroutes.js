const express = require('express');
const userroutes = express.Router();
const { addproduct,updateproduct,deleteproduct,getmyproducts } = require('../controller/product');
const { addadmin, removeuser, getallusers } = require('../controller/admin');
const usermiddleware = require('../middleware/usermiddleware');
const adminmiddleware = require('../middleware/adminmiddleware');

userroutes.post('/add',usermiddleware,addproduct);
userroutes.get('/products', usermiddleware, getmyproducts);
userroutes.put('/update/:id',usermiddleware,updateproduct);
userroutes.delete('/delete/:id',usermiddleware,deleteproduct);

userroutes.post('/admin/register',adminmiddleware,addadmin);
userroutes.delete('/admin/remove/:id', adminmiddleware, removeuser);
userroutes.get('/admin/users', adminmiddleware, getallusers);

module.exports = userroutes;

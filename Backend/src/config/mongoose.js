const mongoose = require('mongoose')
const url = 'mongodb+srv://hardikmathur11:Mongowithhardik@cluster0.0stebd8.mongodb.net/crud'


const connectdatabase = async () => {
    try{
       await mongoose.connect(url);
    }
    catch(err)
    {
        console.log('Error in connecting to database :' + err)
        
    }
}

module.exports = {connectdatabase}
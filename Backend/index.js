const express = require('express');
const app = express();
const cors = require('cors');
const { connectdatabase } = require('./src/config/mongoose');
const authRoutes = require('./src/routes/authroutes');
const userroutes = require('./src/routes/userroutes');

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());



const cookieParser = require('cookie-parser');
app.use(cookieParser());
app.use('/api/v1/auth', authRoutes);

app.use('/api/v1/user', userroutes);
app.get('/hy', (req, res) => {
    res.send('Hello world')
})


const initializeconnection = async () => {
    try {
        await connectdatabase();
        console.log('Database connected successfully');
        app.listen(4000, () => {
            console.log('Server is running on port 4000');
        })
    }
    catch (err) {
        console.log('Error in connecting to database :' + err)
    }
}
initializeconnection();
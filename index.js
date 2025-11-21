const express = require('express')
const app = express()
const router = express.Router();
const db = require('./dbconfig')
const User = require('./models/users')
require('dotenv').config();

const userRoute = require('./routes/user')
//db connection
db(process.env.DB_URI);

app.use(express.urlencoded({extended: false}))

router.use('/users',userRoute) // if we use this instead app.use() we need to mount the router with app as below 

//mount the router on app 
app.use('/',router)

// app.get('/users', userRoutes)

app.listen(8000, ()=> {
    console.log("Express web server is running")
})
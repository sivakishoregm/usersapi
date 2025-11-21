const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
    },
    age: {
        type: Number,
        required: true
    }
})

const User = mongoose.model('Users',userSchema)


module.exports = User;
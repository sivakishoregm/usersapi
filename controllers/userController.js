const User = require('../models/users')

const getUsers = async (req,res)=> {
    const data = await User.find({})
    return res.json(data)
}

module.exports= { getUsers };
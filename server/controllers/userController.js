const Admin = require('../models/Admin')
const bcrypt = require('bcrypt')

exports.registerUser = async(req,res) =>{
    try{
        const {username,email,password} = req.body
        const exist = await Admin.findOne({email})
        if(exist)return res.status(400).json({message: "Email already present"})

        const user = await Admin.create({ username,email,password});
        res.status(201).json({message: "Admin registered"});
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
}

exports.loginUser = async(req,res) =>{
    try{
        const {email,password} = req.body
        const user = await Admin.findOne({email})

        if(!user || !(await bcrypt.compare(password,user.password)))
            return res.status(401).json({message:"Invalid data"})
        res.json({message: "Login successful"});
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
}

exports.updateUser = async(req,res) => {
    try{
        const { username,email,password} = req.body
        const updates = {}

        if(username) updates.name = name;
        if(email) updates.email = email;
        if(password){
            const bcrypt = await bcrypt.hash(password,8);
            updates.password = await bcrypt
        }
    }catch{

    }
}
import User from "../Models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'

dotenv.config();

export const RegisterUser=   async(req,res)=>{
    // Logic to create a user
    try{    
        const user= new User(req.body);
        const hashedPassword= await bcrypt.hash(user.password,10);
        user.password = hashedPassword;

        user.save();

        const userexists =await User.findOne({email:user.email});
        if(userexists){
            res.status(400).json({message: "User already exists"});
        } else {
            res.status(200).json({message: "User created successfully", data: user});
        }
    }   
    catch(error){
        res.status(500).json({message: "Error creating user", error: error.message});
    }
}


export const LoginUser = async(req,res)=>{

    const {email,password}= req.body;
    try{
        const user= await User.findOne({email:email});
        if(!user){
            return res.status(404).json({message: "User not found"});
        }
         const isPasswordvalid = await bcrypt.compare(password,user.password);
        if(!isPasswordvalid){
            return res.status(401).json({message: "Invalid password"});
        }
        const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"});
        user.token = token;
        await user.save();
        res.status(200).json({message: "Login successful", token: token});
    }
    catch(error){
        res.status(500).json({message: "Error logging in", error: error.message});
    }   
}



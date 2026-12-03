import mongoose from "mongoose";



const UserSchema = new mongoose.Schema({

    name: {
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:['Admin','employee'],
        default:'employee'
    },
    department:String,
    status:{
        type:String,
        enum:['active','inactive'],
        default:'active'
    },
    token:{
        type:String
    }
    


}) 

const User = mongoose.model('User', UserSchema);

export default User;
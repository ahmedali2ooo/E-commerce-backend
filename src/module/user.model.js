import mongoose from "mongoose";

const userSchem = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
   
    password:{
        type:String,
        required: true
    },
    adress:{
        country:{
            type:String,

        },
        city:{
            type:String,
        },
    },
    verified:{
        type:Boolean,
        default:false
    },
    
    
},{timestamps:true})

export const userModel = mongoose.model("User",userSchem)
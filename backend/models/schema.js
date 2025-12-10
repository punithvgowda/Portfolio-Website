const mongoose=require("mongoose")
const userschema=new mongoose.Schema({
    firstname:String,
    lastname:String,
    message:String,
    subject:String,
    email:String,
    date:{
        type:Date,
        default:Date.now
    }
})
const user=mongoose.model("user",userschema)
module.exports=user;
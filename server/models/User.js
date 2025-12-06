const mongoose=require('mongoose')

const userSchema=mongoose.Schema({
    userName:String,
    userEmail:{
        type:String,
        unique:true
    },
    password:String,
    role:{
        type:String,
        enum:["user","instructor"]
    }
})

module.exports=mongoose.model("User",userSchema)
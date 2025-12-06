const mongoose=require('mongoose')

const studentCourses=mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    courses:[
        {
            courseId:String,
            title:String,
            instructorId:String,
            instructorName:String,
            instructorEmail:String,
            dateOfPurchase:Date,
            courseImage:String
        }
    ]
})

module.exports=mongoose.model("StudentCourses",studentCourses)
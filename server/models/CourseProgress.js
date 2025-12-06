const mongoose=require('mongoose')


const lectureProgressSchema=mongoose.Schema({
    lectureId:String,
    viewed:Boolean,
    dateViewed:Date
})

const courseProgress=mongoose.Schema({
    userId:String,
    courseId:String,
    completed:Boolean,
    completionDate:Date,
    lecturesProgress:[]
})

module.exports=mongoose.model("CourseProgress",courseProgress)
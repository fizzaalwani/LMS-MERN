const mongoose = require('mongoose')

const LectureSchema=mongoose.Schema({
    title:String,
    videoURL:String,
    publicID:String,
    freePreview:Boolean
})
const courseSchema = mongoose.Schema({
    instructorId: String,
    instructorName: String,
    instructorEmail: String,
    date: Date,
    title: String,
    category: String,
    level: String,
    description: String,
    subtitle: String,
    objectives:String,
    language: String,
    welcomeMessage: String,
    image: String,
    price: Number,
    students: [
        {
            studentId: String,
            studentName: String,
            studentEmail: String
        }
    ],
    curriculum: [
        LectureSchema
    ],
    isPublished:Boolean
})

module.exports=mongoose.model("Course",courseSchema)
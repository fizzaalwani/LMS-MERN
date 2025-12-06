require('dotenv').config()
const express=require('express')
const cors=require('cors')
const mongoose= require('mongoose')
const authRoutes=require('./routes/auth-routes/index')
const mediaRoutes=require('./routes/instructor-routes/media-routes')
const instructorCourseRoutes=require('./routes/instructor-routes/course-routes')
const studentCoursesRoutes=require('./routes/student-routes/student-courses')

const app=express()

app.use(cors({
    methods:['GET','POST','DELETE','PUT'],
    allowedHeaders:['Content-Type','Authorization']
}))
app.use(express.json()) //parse coming data
app.use(express.urlencoded({extended:true}))
app.use((err,req,res,next)=>{
    console.log(err.stack)
    res.status(500).json({
        success:false,
        message:"Internal server error"
    })
})


//database connection
mongoose
.connect(process.env.MONGODB_URI)
.then(()=>console.log("database connected"))
.catch((err)=>console.log(err))

//routes middlewares
app.use('/auth',authRoutes)
app.use('/media',mediaRoutes)
app.use('/instrutor/course',instructorCourseRoutes)
app.use('/student/course',studentCoursesRoutes)

//test route
app.get('/',(req,res)=>{
    console.log("Hello from home page")
})

app.listen(process.env.PORT,()=>console.log("Server running on port 3000"))
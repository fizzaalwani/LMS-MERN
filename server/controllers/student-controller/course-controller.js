const courseModel=require('../../models/Course')
const studentCourseModel=require('../../models/StudentCourses')

const getAllCoursesForStudent=async(req,res)=>{
     try{
      let courses=await courseModel.find({})
      return res.status(200).json({
        success:true,
        data:courses
      })
    }catch(err){
         return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }
}

const getCourseDetailsForStudentById=async(req,res)=>{
     try{
        let courseDetails=await courseModel.findById(req.params.courseId)
        if(!courseDetails) return res.status(404).json({
            success:true,
            message:"course not found"
        })

        return res.status(200).json({
            success:true,
            data:courseDetails
        })

    }catch(err){
         return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }
}
const isCourseBoughtByStudent=async(req,res)=>{
     try{

        const {courseId,studentId}=req.body
        let studentExists=await studentCourseModel.findOne({userId:studentId})
        if(!studentExists) return res.status(400).json({
            success:false,
            message:"course not purchased"
        })

        let currentCourseBoughtByStudent=studentExists.courses.some(c=>c.courseId==courseId)

        return res.status(200).json({
            success:true,
            data:currentCourseBoughtByStudent
        })


    }catch(err){
         return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }
}
module.exports={
    getAllCoursesForStudent,
    getCourseDetailsForStudentById,
    isCourseBoughtByStudent
}
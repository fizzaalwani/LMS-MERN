const studentCourses=require('../../models/StudentCourses')


const getCoursesByStudentId=async(req,res)=>{
    try{
        let coursesBoughtByStudent=await studentCourses.findOne({userId:req.params.studentId})

        return res.status(200).json({
            success:false,
            data:coursesBoughtByStudent.courses
        })

    }catch(err){
        return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }
}

module.exports={getCoursesByStudentId}
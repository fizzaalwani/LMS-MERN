const courseModel=require('../../models/Course')


const addCourse=async(req,res)=>{
    try{
        const courseData=req.body

        const course=await courseModel.create(courseData)

        return res.status(201).json({
            success:true,
            message:"Course created successfully",
            data:course
        })

    }catch(err){
        console.log(err)
        return res.status(500).json({
            succcess:false,
            message:"Internal server error"
        })
    }
}

const getAllCourses=async(req,res)=>{
    try{

        const courses=await courseModel.find({})
        res.status(200).json({
            success:true,
            data:courses
        })
        
    }catch(err){
        return res.status(500).json({
            succcess:false,
            message:"Internal server error"
        })
    }
}

const getCourseDetailsById=async(req,res)=>{
    try{
    
        let course=await courseModel.findById(req.params.id)
        if(!course) return res.status(404).json({
            success:false,
            message:"Course not available"
        })

        return res.status(200).json({
            success:true,
            data:course
        })  

    }catch(err){
        return res.status(500).json({
            succcess:false,
            message:"Internal server error"
        })
    }
}

const updateCourseById=async(req,res)=>{
    try{

        let updatedCourseInfo=req.body
        let updatedCourse=await courseModel.findByIdAndUpdate(req.params.id,updatedCourseInfo,{new:true})
         if(!updatedCourse) return res.status(404).json({
            success:false,
            message:"Course not found"
         })
         return res.status(200).json({
            success:true,
            message:"Course updated successfully",
            data:updatedCourse
         })

    }catch(err){
        return res.status(500).json({
            succcess:false,
            message:"Internal server error"
        })
    }
}

module.exports={addCourse,getAllCourses,getCourseDetailsById,updateCourseById}
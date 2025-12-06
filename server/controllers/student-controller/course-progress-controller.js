

//mark current lecture as viewed
const markCurrentLectureAsViewed=async(req,res)=>{
    try{

    }catch(err){
         return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }
}

//get current course progress
const getCurrentCourseProgress=async(req,res)=>{
     try{

    }catch(err){
         return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }
}

//reset course progress
const resetCurrentCourseProgress=async(req,res)=>{
    try{

    }catch(err){
         return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }
}

module.exports={
    getCurrentCourseProgress,
    resetCurrentCourseProgress,
    markCurrentLectureAsViewed
}
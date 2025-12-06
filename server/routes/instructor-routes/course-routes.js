const express=require('express')
const {addCourse, getAllCourses, getCourseDetailsById, updateCourseById}=require('../../controllers/instructor-controllers/course-controller')

const router=express.Router()

router.post('/add',addCourse)
router.get('/get',getAllCourses)
router.get('/get/details/:id',getCourseDetailsById)
router.put('/update/:id',updateCourseById)


module.exports=router
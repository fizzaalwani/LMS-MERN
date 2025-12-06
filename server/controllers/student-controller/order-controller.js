const studentCoursesModel = require('../../models/StudentCourses')

const buyCourse = async (req, res) => {
    try {
        const { userId, courseId, title, instructorId, instructorName, instructorEmail, dateOfPurchase, courseImage } = req.body

        let studentCourse = await studentCoursesModel.findOne({ userId })
        if (!studentCourse) {

            studentCourse = await studentCoursesModel.create({
                userId,
                courses: [
                    {
                        courseId, title, instructorId, instructorName, instructorEmail, dateOfPurchase, courseImage
                    }
                ]
            })
        } else {

            const alreadyBoughtCourse=await studentCourse.courses
            .some(c=>c.courseId.toString()==courseId) 

            if (alreadyBoughtCourse) {
                return res.status(400).json({
                    success: false,
                    message: "Course already purchased!"
                })
            }
             studentCourse.courses.push({
                courseId,
                title,
                instructorId,
                instructorName,
                instructorEmail,
                dateOfPurchase,
                courseImage
             })

        }

      res.status(200).json({
            success: true,
            data: studentCourse
        })


    } catch (err) {
        return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }
}
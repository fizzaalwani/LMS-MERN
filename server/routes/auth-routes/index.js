const express=require('express')
const {registerUser, loginUser}=require('../../controllers/auth-controllers/index')
const authMiddleware=require('../../middlewares/auth-middleware')
const router=express.Router()

router.post('/register',registerUser)
router.post('/login', loginUser)
router.post('/check-auth',authMiddleware,(req,res)=>{
    const user=req.user

    return res.status(200).json({
        success:true,
        message:"Authenticated",
        data:{
            user
        }
    })
})

module.exports=router

const jwt = require('jsonwebtoken')

const verifyToken=(token,key)=>{
    return jwt.verify(token,key)
}

const authenticate=async(req,res,next)=>{
    const authHeader=req.headers.authorization

    console.log("Auth header : ",authHeader)

    if(!authHeader){
        res.status(401).json({
            success:false,
            message:"Authentication failed"
        })
    }
    const token=authHeader.split(' ')[1]
    const payload=verifyToken(token,process.env.JWT_SECRET_KEY)

    req.user=payload
    next()
}

module.exports=authenticate
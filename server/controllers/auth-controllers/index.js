const userModel = require('../../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
    try {
        const { userName, userEmail, password, role } = req.body

        const existingUser = await userModel.findOne({
            $or: [{ userName }, { userEmail }]
        })
        if (existingUser) return res.status(400).json({
            success: false,
            message: 'Username or User email already exists'
        })

        const hashedPassword = await bcrypt.hash(password, 10)
        let user = await userModel.create({
            userName,
            userEmail,
            password: hashedPassword,
            role
        })

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            user
        })

    } catch (err) {
        return res.status(500).json({
            succcess: false,
            message: "Internal server error"
        })
    }

}

const loginUser = async (req, res) => {
    try{
        const { userEmail, password } = req.body
    const checkUser = await userModel.findOne({ userEmail })
    if (!userEmail || !(await bcrypt.compare(password, checkUser.password))) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }

    const accessToken = jwt.sign({
        _id: checkUser._id,
        userName: checkUser.userName,
        uerEmail: checkUser.userEmail,
        role: checkUser.role
    }, process.env.JWT_SECRET_KEY, { expiresIn: '120m' })

    res.status(200).json({
        success: true,
        message: "User logged in successfully",
        data: {
            accessToken,
            user: {
                _id: checkUser._id,
                userName: checkUser.userName,
                uerEmail: checkUser.userEmail,
                role: checkUser.role
            }
        }
    }) 

    }catch(err){
         return res.status(500).json({
            succcess:false,
            message:"Internal server error"
        })
    }
   
}

module.exports = { registerUser, loginUser }
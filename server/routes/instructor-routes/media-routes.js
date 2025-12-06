const express = require('express')
const multer = require('multer')
const path = require('path');
const { uploadMediaToCloudinary, deleteMediaFromCloudinary } = require('../../utils/cloudinary')

const router = express.Router()

const upload = multer({ dest: 'uploads/' })

router.post('/upload', upload.single('file'), async (req, res) => {
    try {
        console.log("Field info  :", req.file.path)
        const result = await uploadMediaToCloudinary(path.resolve(req.file.path))
        return res.status(400).json({
            success: true,
            data: result
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error uploading pic to cloudinary",
        })
        console.log(err)
    }

})

router.delete('/delete/:id', async (req, res) => {
    try {
        const id = req.params.id
        if (!id) return res.status(400).json({
            success: false,
            message: "Asset id is required"
        })

        await deleteMediaFromCloudinary(id)
        return res.status(200).json({
            success: false,
            message: "Asset deleted successfully from cloudinary"
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error deleting pic from cloudinary"
        })
    }
})

module.exports=router


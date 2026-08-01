const router = require('express').Router()
const multer = require("multer")
const path = require('path')
const upload = multer({dest: path.join(__dirname, '../public/gallary/uploads/')})


router.post('/upload', upload.single('image'), (req,res)=>{
    const image = req.body.image;
    res.json({path: '/gallary/uploads/' + req.file.filename})
})

module.exports = router;
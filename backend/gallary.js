const router = require('express').Router();
const multer = require("multer");
const path = require('path');
const fs = require('fs');

// Helper: get next available number
function getNextFileNumber(dir) {
    const files = fs.readdirSync(dir);
    const numbers = files
        .map(f => parseInt(f.split('.')[0]))
        .filter(n => !isNaN(n));
    return numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
}

// Custom storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, '../public/gallary/uploads/');
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const uploadPath = path.join(__dirname, '../public/gallary/uploads/');
        const ext = path.extname(file.originalname); // .jpg, .png, etc.
        const number = getNextFileNumber(uploadPath);
        cb(null, number + ext);
    }
});

const upload = multer({ storage });

router.post('/upload', upload.single('image'), (req, res) => {
    res.json({ 
        path: '/gallary/uploads/' + req.file.filename 
    });
});

router.get('/images', (req, res) => {
    const dir = path.join(__dirname, '../public/gallary/uploads/');
    fs.readdir(dir, (err, files) => {
        if (err) return res.json([]);
        const images = files.map(f => '/gallary/uploads/' + f);
        res.json(images);
    });
});

module.exports = router;
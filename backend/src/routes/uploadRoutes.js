const express = require('express');
const { uploadImage } = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');
const { handleSingleUpload } = require('../middleware/upload');

const router = express.Router();

router.post('/', protect, handleSingleUpload('file'), uploadImage);

module.exports = router;

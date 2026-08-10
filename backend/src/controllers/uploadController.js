const { isS3Configured } = require('../config/s3');

// @desc    Upload an image file (S3 or local fallback)
// @route   POST /api/uploads
// @access  Private
exports.uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Please upload an image file.',
    });
  }

  res.status(200).json({
    success: true,
    message: isS3Configured
      ? 'Image uploaded successfully to AWS S3.'
      : 'Image uploaded successfully to local storage engine.',
    url: req.uploadedFileUrl,
    storage: isS3Configured ? 'AWS S3' : 'Local Disk',
    fileName: req.file.originalname,
  });
};

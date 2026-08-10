const { upload, isS3Configured } = require('../config/s3');

// Middleware to handle single image upload with error catching
const handleSingleUpload = (fieldName) => {
  const uploadMiddleware = upload.single(fieldName);

  return (req, res, next) => {
    uploadMiddleware(req, res, (err) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: err.message || 'File upload error occurred',
        });
      }

      if (req.file) {
        // If S3 is configured, multerS3 provides location, otherwise local file path
        if (isS3Configured && req.file.location) {
          req.uploadedFileUrl = req.file.location;
        } else {
          const host = req.get('host');
          const protocol = req.protocol;
          req.uploadedFileUrl = `${protocol}://${host}/uploads/${req.file.filename}`;
        }
      }

      next();
    });
  };
};

module.exports = { handleSingleUpload };

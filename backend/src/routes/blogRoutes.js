const express = require('express');
const {
  getBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
  toggleLikeBlog,
  addComment,
} = require('../controllers/blogController');
const { protect } = require('../middleware/auth');
const { handleSingleUpload } = require('../middleware/upload');

const router = express.Router();

router
  .route('/')
  .get(getBlogs)
  .post(protect, handleSingleUpload('coverImage'), createBlog);

router
  .route('/:id')
  .get(getBlog)
  .put(protect, handleSingleUpload('coverImage'), updateBlog)
  .delete(protect, deleteBlog);

router.route('/:id/like').post(protect, toggleLikeBlog);
router.route('/:id/comments').post(protect, addComment);

module.exports = router;

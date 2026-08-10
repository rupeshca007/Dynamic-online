const express = require('express');
const {
  getCommunities,
  getCommunity,
  createCommunity,
  updateCommunity,
  deleteCommunity,
  joinCommunity,
  leaveCommunity,
} = require('../controllers/communityController');
const { protect } = require('../middleware/auth');
const { handleSingleUpload } = require('../middleware/upload');

const router = express.Router();

router
  .route('/')
  .get(getCommunities)
  .post(protect, handleSingleUpload('bannerImage'), createCommunity);

router
  .route('/:id')
  .get(getCommunity)
  .put(protect, handleSingleUpload('bannerImage'), updateCommunity)
  .delete(protect, deleteCommunity);

router.route('/:id/join').post(protect, joinCommunity);
router.route('/:id/leave').post(protect, leaveCommunity);

module.exports = router;

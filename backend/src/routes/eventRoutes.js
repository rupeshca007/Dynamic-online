const express = require('express');
const { getEvents, getEvent, registerForEvent, createEvent } = require('../controllers/eventController');
const { protect, optionalAuth } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/rbac');
const { handleSingleUpload } = require('../middleware/upload');

const router = express.Router();

router
  .route('/')
  .get(getEvents)
  .post(protect, authorizeRoles('admin', 'moderator'), handleSingleUpload('image'), createEvent);

router.route('/:id').get(getEvent);
router.route('/:id/register').post(optionalAuth, registerForEvent);

module.exports = router;

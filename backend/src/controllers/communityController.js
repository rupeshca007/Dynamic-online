const Community = require('../models/Community');
const User = require('../models/User');

// @desc    Get all communities (with search, category filter, pagination)
// @route   GET /api/communities
// @access  Public
exports.getCommunities = async (req, res, next) => {
  try {
    const { category, search, sort } = req.query;
    let queryObj = {};

    if (category && category !== 'All') {
      queryObj.category = category;
    }

    if (search) {
      queryObj.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    let query = Community.find(queryObj).populate('creator', 'name avatar');

    if (sort === 'popular') {
      // sort by member count
      query = query.sort({ members: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const communities = await query;

    res.status(200).json({
      success: true,
      count: communities.length,
      data: communities,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single community by ID or slug
// @route   GET /api/communities/:id
// @access  Public
exports.getCommunity = async (req, res, next) => {
  try {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.params.id);
    const query = isObjectId ? { _id: req.params.id } : { slug: req.params.id };

    const community = await Community.findOne(query)
      .populate('creator', 'name email avatar role')
      .populate('members', 'name avatar bio role');

    if (!community) {
      return res.status(404).json({
        success: false,
        message: 'Community not found',
      });
    }

    res.status(200).json({
      success: true,
      data: community,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new community
// @route   POST /api/communities
// @access  Private (Authenticated users)
exports.createCommunity = async (req, res, next) => {
  try {
    const { name, description, category, bannerImage, socialLinks } = req.body;

    const banner = req.uploadedFileUrl || bannerImage || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80';

    const community = await Community.create({
      name,
      description,
      category: category || 'General',
      bannerImage: banner,
      creator: req.user.id,
      members: [req.user.id], // Creator automatically becomes first member
      socialLinks: socialLinks || {},
    });

    // Add to user's joined communities
    await User.findByIdAndUpdate(req.user.id, {
      $addToSet: { joinedCommunities: community._id },
    });

    res.status(201).json({
      success: true,
      data: community,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update community
// @route   PUT /api/communities/:id
// @access  Private (Creator, Moderator, or Admin)
exports.updateCommunity = async (req, res, next) => {
  try {
    let community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({
        success: false,
        message: 'Community not found',
      });
    }

    // Role & Ownership check
    const isOwner = community.creator.toString() === req.user.id;
    const isStaff = ['admin', 'moderator'].includes(req.user.role);

    if (!isOwner && !isStaff) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this community.',
      });
    }

    if (req.uploadedFileUrl) {
      req.body.bannerImage = req.uploadedFileUrl;
    }

    community = await Community.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: community,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete community
// @route   DELETE /api/communities/:id
// @access  Private (Creator, Moderator, or Admin)
exports.deleteCommunity = async (req, res, next) => {
  try {
    const community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({
        success: false,
        message: 'Community not found',
      });
    }

    // RBAC & ownership check
    const isOwner = community.creator.toString() === req.user.id;
    const isStaff = ['admin', 'moderator'].includes(req.user.role);

    if (!isOwner && !isStaff) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this community.',
      });
    }

    await community.deleteOne();

    // Pull from all users' joined lists
    await User.updateMany(
      { joinedCommunities: req.params.id },
      { $pull: { joinedCommunities: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Community deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Join a community
// @route   POST /api/communities/:id/join
// @access  Private
exports.joinCommunity = async (req, res, next) => {
  try {
    const community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({
        success: false,
        message: 'Community not found',
      });
    }

    // Add user to community members
    if (!community.members.includes(req.user.id)) {
      community.members.push(req.user.id);
      await community.save();
    }

    // Add community to user's joined list
    await User.findByIdAndUpdate(req.user.id, {
      $addToSet: { joinedCommunities: community._id },
    });

    res.status(200).json({
      success: true,
      message: `Successfully joined ${community.name}`,
      data: community,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Leave a community
// @route   POST /api/communities/:id/leave
// @access  Private
exports.leaveCommunity = async (req, res, next) => {
  try {
    const community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({
        success: false,
        message: 'Community not found',
      });
    }

    // Remove user from community members
    community.members = community.members.filter(
      (memberId) => memberId.toString() !== req.user.id
    );
    await community.save();

    // Remove community from user's joined list
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { joinedCommunities: community._id },
    });

    res.status(200).json({
      success: true,
      message: `Left ${community.name}`,
      data: community,
    });
  } catch (error) {
    next(error);
  }
};

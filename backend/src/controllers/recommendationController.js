const Community = require('../models/Community');
const Blog = require('../models/Blog');

// @desc    Get dynamic recommendations for user based on interests or trending activity
// @route   GET /api/recommendations
// @access  Public (Enhanced if authenticated)
exports.getRecommendations = async (req, res, next) => {
  try {
    const trendingCommunities = await Community.find()
      .sort({ createdAt: -1 })
      .limit(3)
      .select('name slug description bannerImage category');

    const recommendedBlogs = await Blog.find()
      .sort({ createdAt: -1 })
      .limit(3)
      .select('title slug excerpt coverImage readTime authorName');

    const tags = ['Photography Club', 'Startup Meet', 'Book Fair', 'Heritage Walk', 'Tech Innovation', 'Lalbagh Readers'];

    res.status(200).json({
      success: true,
      data: {
        tags,
        communities: trendingCommunities,
        blogs: recommendedBlogs,
      },
    });
  } catch (error) {
    next(error);
  }
};

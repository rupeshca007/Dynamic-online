const Blog = require('../models/Blog');

// @desc    Get all blogs (with category filter, search, sorting)
// @route   GET /api/blogs
// @access  Public
exports.getBlogs = async (req, res, next) => {
  try {
    const { category, search, tag, sort } = req.query;
    let queryObj = {};

    if (category && category !== 'All') {
      queryObj.category = category;
    }

    if (tag) {
      queryObj.tags = tag;
    }

    if (search) {
      queryObj.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    let query = Blog.find(queryObj)
      .populate('author', 'name avatar role')
      .populate('community', 'name slug');

    if (sort === 'popular') {
      query = query.sort({ likes: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const blogs = await query;

    res.status(200).json({
      success: true,
      count: blogs.length,
      data: blogs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single blog by ID or slug
// @route   GET /api/blogs/:id
// @access  Public
exports.getBlog = async (req, res, next) => {
  try {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.params.id);
    const query = isObjectId ? { _id: req.params.id } : { slug: req.params.id };

    const blog = await Blog.findOne(query)
      .populate('author', 'name avatar bio role')
      .populate('community', 'name slug bannerImage');

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new blog post
// @route   POST /api/blogs
// @access  Private (Authenticated users)
exports.createBlog = async (req, res, next) => {
  try {
    const { title, excerpt, content, coverImage, category, tags, community, readTime } = req.body;

    const image = req.uploadedFileUrl || coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80';

    const blog = await Blog.create({
      title,
      excerpt: excerpt || content.slice(0, 160) + '...',
      content,
      coverImage: image,
      category: category || 'General',
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map((t) => t.trim()) : ['Bangalore', 'Community']),
      author: req.user.id,
      authorName: req.user.name,
      community: community || null,
      readTime: readTime || `${Math.max(1, Math.ceil(content.split(' ').length / 200))} min read`,
    });

    res.status(201).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update blog post
// @route   PUT /api/blogs/:id
// @access  Private (Author, Moderator, or Admin)
exports.updateBlog = async (req, res, next) => {
  try {
    let blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    // Role & Ownership check
    const isOwner = blog.author.toString() === req.user.id;
    const isStaff = ['admin', 'moderator'].includes(req.user.role);

    if (!isOwner && !isStaff) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to edit this blog post.',
      });
    }

    if (req.uploadedFileUrl) {
      req.body.coverImage = req.uploadedFileUrl;
    }

    blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete blog post
// @route   DELETE /api/blogs/:id
// @access  Private (Author, Moderator, or Admin)
exports.deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    const isOwner = blog.author.toString() === req.user.id;
    const isStaff = ['admin', 'moderator'].includes(req.user.role);

    if (!isOwner && !isStaff) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this blog post.',
      });
    }

    await blog.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like / Unlike blog post
// @route   POST /api/blogs/:id/like
// @access  Private
exports.toggleLikeBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    const hasLiked = blog.likes.includes(req.user.id);

    if (hasLiked) {
      // Remove like
      blog.likes = blog.likes.filter((userId) => userId.toString() !== req.user.id);
    } else {
      // Add like
      blog.likes.push(req.user.id);
    }

    await blog.save();

    res.status(200).json({
      success: true,
      liked: !hasLiked,
      likeCount: blog.likes.length,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to blog post
// @route   POST /api/blogs/:id/comments
// @access  Private
exports.addComment = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Please provide comment text',
      });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    const newComment = {
      user: req.user.id,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      text: text.trim(),
    };

    blog.comments.unshift(newComment);
    await blog.save();

    res.status(201).json({
      success: true,
      data: blog.comments,
    });
  } catch (error) {
    next(error);
  }
};

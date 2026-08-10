const Event = require('../models/Event');

// @desc    Get all events
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res, next) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: events.length,
      data: events,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
exports.getEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }
    res.status(200).json({
      success: true,
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Register for an event
// @route   POST /api/events/:id/register
// @access  Public (Optional Auth attaches user ID)
exports.registerForEvent = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }

    const alreadyRegistered = event.registrations.some(
      (r) => r.email.toLowerCase() === email.toLowerCase()
    );

    if (alreadyRegistered) {
      return res.status(400).json({
        success: false,
        message: 'You have already registered for this event with this email address.',
      });
    }

    event.registrations.push({
      name,
      email,
      user: req.user ? req.user.id : null,
    });

    await event.save();

    res.status(200).json({
      success: true,
      message: `Successfully registered ${name} for ${event.title}!`,
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private (Admin / Moderator)
exports.createEvent = async (req, res, next) => {
  try {
    const { title, description, location, date, category, image, galleryImages } = req.body;

    const event = await Event.create({
      title,
      description,
      location,
      date,
      category: category || 'General',
      image: req.uploadedFileUrl || image || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
      galleryImages: galleryImages || [],
      organizer: req.user ? req.user.name : 'Bangalore Explore Team',
    });

    res.status(201).json({
      success: true,
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

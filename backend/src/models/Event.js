const mongoose = require('mongoose');

const EventRegistrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    registeredAt: {
      type: Date,
      default: Date.now,
    },
  }
);

const EventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide an event title'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide event description'],
    },
    location: {
      type: String,
      required: [true, 'Please provide event location in Bangalore'],
    },
    date: {
      type: String,
      required: [true, 'Please provide date/time (e.g. Every Sunday 10am - 1pm)'],
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    },
    galleryImages: [
      {
        type: String,
      },
    ],
    organizer: {
      type: String,
      default: 'Bangalore Explore Team',
    },
    category: {
      type: String,
      enum: ['Photography', 'Heritage & History', 'Tech & Networking', 'Reading & Books', 'General'],
      default: 'General',
    },
    registrations: [EventRegistrationSchema],
    capacity: {
      type: Number,
      default: 50,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

EventSchema.virtual('registrationCount').get(function () {
  return this.registrations ? this.registrations.length : 0;
});

module.exports = mongoose.model('Event', EventSchema);

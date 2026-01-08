const mongoose = require('mongoose');

const facilitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom est requis'],
    unique: true
  },
  type: {
    type: String,
    enum: ['football', 'gym', 'fitness', 'pool', 'tennis', 'basketball', 'event_hall', 'restaurant'],
    required: true
  },
  description: String,
  capacity: Number,
  pricePerHour: {
    type: Number,
    required: true,
    min: 0
  },
  images: [String],
  features: [String],
  rules: String,
  schedule: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String }
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  maxPlayers: Number,
  coachesAvailable: Boolean,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Facility', facilitySchema);
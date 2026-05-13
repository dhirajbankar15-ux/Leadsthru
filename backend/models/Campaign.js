const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['email', 'social', 'search', 'display', 'video'],
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'paused', 'completed'],
    default: 'draft'
  },
  budget: {
    type: Number,
    required: true,
    min: 0
  },
  targetAudience: {
    type: String,
    trim: true
  },
  content: {
    headline: String,
    body: String,
    cta: String
  },
  image: {
    type: String,
    default: null
  },
  settings: {
    schedule: {
      startDate: Date,
      endDate: Date,
      timezone: String
    },
    targeting: {
      ageRange: String,
      locations: [String],
      interests: [String]
    },
    automation: {
      followUp: {
        enabled: { type: Boolean, default: true },
        delay: { type: Number, default: 24 }, // hours
        maxAttempts: { type: Number, default: 3 }
      },
      leadScoring: {
        enabled: { type: Boolean, default: true },
        criteria: [String]
      }
    }
  },
  metrics: {
    impressions: { type: Number, default: 0 },
    clicks: { type: Number, default: 0 },
    conversions: { type: Number, default: 0 },
    cost: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 }
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for better query performance
campaignSchema.index({ createdBy: 1 });
campaignSchema.index({ status: 1 });
campaignSchema.index({ type: 1 });
campaignSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Campaign', campaignSchema);

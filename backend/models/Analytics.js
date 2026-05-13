const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    unique: true
  },
  leads: {
    total: { type: Number, default: 0 },
    new: { type: Number, default: 0 },
    qualified: { type: Number, default: 0 },
    converted: { type: Number, default: 0 },
    lost: { type: Number, default: 0 }
  },
  campaigns: {
    total: { type: Number, default: 0 },
    active: { type: Number, default: 0 },
    completed: { type: Number, default: 0 },
    paused: { type: Number, default: 0 }
  },
  performance: {
    conversionRate: { type: Number, default: 0 },
    costPerLead: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 },
    roi: { type: Number, default: 0 }
  },
  traffic: {
    totalVisitors: { type: Number, default: 0 },
    uniqueVisitors: { type: Number, default: 0 },
    bounceRate: { type: Number, default: 0 },
    avgSessionDuration: { type: Number, default: 0 }
  },
  engagement: {
    emailOpens: { type: Number, default: 0 },
    clickThroughRate: { type: Number, default: 0 },
    socialShares: { type: Number, default: 0 },
    avgEngagementTime: { type: Number, default: 0 }
  },
  demographics: {
    ageGroups: [{
      range: String,
      count: Number,
      conversionRate: Number
    }],
    locations: [{
      country: String,
      city: String,
      count: Number,
      conversionRate: Number
    }],
    devices: [{
      type: String,
      count: Number,
      conversionRate: Number
    }]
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
analyticsSchema.index({ date: -1 });
analyticsSchema.index({ 'performance.conversionRate': -1 });

module.exports = mongoose.model('Analytics', analyticsSchema);

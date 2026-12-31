import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  cname: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 150
  },

  wid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Workspace',
    required: true
  },

  templates: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Template'
  }],

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  status: {
    type: String,
    enum: [
      'Draft',
      'Scheduled',
      'Active',
      'Paused',
      'Completed',
      'Cancelled'
    ],
    default: 'Draft'
  }
}, {
  timestamps: true
});

// Workspace campaign listing and pagination.
campaignSchema.index({ wid: 1, createdAt: -1 });

export default mongoose.model('Campaign', campaignSchema);
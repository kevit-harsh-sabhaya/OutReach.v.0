import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },

  email: {
    type: String,
    lowercase: true,
    trim: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },

  cno: {
    type: String,
    required: true,
    trim: true
  },

  wid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Workspace',
    required: true
  },

  tags: {
    type: [{
      type: String,
      trim: true
    }],
    default: []
  },

  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// A phone number should be unique within a workspace.
contactSchema.index(
  { wid: 1, cno: 1 },
  { unique: true }
);

contactSchema.index({ wid: 1, tags: 1 });

export default mongoose.model('Contact', contactSchema);
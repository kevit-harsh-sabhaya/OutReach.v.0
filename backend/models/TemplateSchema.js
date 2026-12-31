import mongoose from 'mongoose';

const templateSchema = new mongoose.Schema({
  tname: {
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

  subject: {
    type: String,
    required: true,
    trim: true,
    maxlength: 300
  },

  body: {
    type: String,
    required: true
  },

  contacts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contact'
  }]
}, {
  timestamps: true
});

// Workspace template listing.
templateSchema.index({ wid: 1, createdAt: -1 });

export default mongoose.model('Template', templateSchema);
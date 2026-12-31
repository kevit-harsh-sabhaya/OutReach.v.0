import mongoose from 'mongoose';

const workspaceSchema = new mongoose.Schema({
  wname: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100
  },

  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Workspace', workspaceSchema);
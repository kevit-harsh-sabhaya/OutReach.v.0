import mongoose from 'mongoose';

const workspaceUserSchema = new mongoose.Schema({
  uid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  wid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Workspace',
    required: true
  },

  role: {
    type: String,
    enum: ['Admin', 'Member'],
    default: 'Member',
    required: true
  },

  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  }
}, {
  timestamps: true
});

workspaceUserSchema.index(
  { uid: 1, wid: 1 },
  { unique: true }
);

workspaceUserSchema.index({ wid: 1, role: 1 });

export default mongoose.model(
  'WorkspaceUser',
  workspaceUserSchema
);
import mongoose from 'mongoose';

const contactMessageSchema = new mongoose.Schema({
  contactId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contact',
    required: true
  },

  campaignId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Campaign',
    default: null
  },

  message: {
    type: String,
    required: true
  },

  type: {
    type: String,
    enum: ['Sent', 'Received'],
    required: true
  },

  status: {
    type: String,
    enum: [
      'Pending',
      'Sent',
      'Delivered',
      'Failed',
      'Bounced'
    ],
    default: 'Pending'
  },

  providerMessageId: {
    type: String,
    default: null
  },

  errorMessage: {
    type: String,
    default: null
  },

  sentAt: {
    type: Date,
    default: null
  },

  receivedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Retrieve contact communication history.
contactMessageSchema.index({
  contactId: 1,
  createdAt: -1
});

// Avoid duplicate provider message IDs when present.
contactMessageSchema.index(
  { providerMessageId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      providerMessageId: { $type: 'string' }
    }
  }
);

export default mongoose.model(
  'ContactMessage',
  contactMessageSchema
);
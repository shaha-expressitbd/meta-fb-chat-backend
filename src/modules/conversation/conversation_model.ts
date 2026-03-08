import { Schema, model } from 'mongoose';
import { IConversation } from './conversation_interface';

const ConversationSchema = new Schema<IConversation>(
  {
    tenantId: { type: String, required: true },
    channelId: { type: Schema.Types.ObjectId, ref: 'Channel', required: true },
    customerId: { type: Schema.Types.ObjectId, ref: 'InboxCustomer', required: true },
    platform: { type: String, required: true },
    externalThreadId: String,

    status: {
      type: String,
      enum: ['open', 'pending', 'resolved', 'bot_handled', 'snoozed'],
      default: 'open',
    },
    assignedToAgentId: String,
    snoozedUntil: Date,

    lastMessagePreview: { type: String, default: '' },
    lastMessageAt: { type: Date, default: Date.now },
    unreadCount: { type: Number, default: 0 },
    isStarred: { type: Boolean, default: false },
    tags: [{ type: String }],

    externalIntegrationMetadata: {
      type: Map,
      of: String,
      default: {},
    },
  },
  { timestamps: true }
);

// Indexes
ConversationSchema.index({ tenantId: 1, status: 1, lastMessageAt: -1 }); // primary list query
ConversationSchema.index({ tenantId: 1, customerId: 1 });
ConversationSchema.index({ tenantId: 1, channelId: 1, externalThreadId: 1 }, { unique: true, sparse: true });
ConversationSchema.index({ tenantId: 1, assignedToAgentId: 1 });
ConversationSchema.index({ tenantId: 1, tags: 1 });

export const Conversation = model<IConversation>('Conversation', ConversationSchema);

import { Schema, model } from 'mongoose';
import { IMessage } from './message_interface';

const MessageSchema = new Schema<IMessage>(
  {
    tenantId: { type: String, required: true },
    conversationId: { type: Schema.Types.ObjectId, ref: 'Conversation', required: true },
    channelId: { type: Schema.Types.ObjectId, ref: 'Channel', required: true },
    customerId: { type: Schema.Types.ObjectId, ref: 'InboxCustomer', required: true },
    platform: { type: String, required: true },
    externalMessageId: { type: String },

    direction: { type: String, enum: ['inbound', 'outbound'], required: true },
    contentType: { type: String, required: true },

    content: {
      text: String,
      caption: String,
      mediaUrl: String,
      mediaMimeType: String,
      fileName: String,
      fileSize: Number,
      templateName: String,
      templateLanguage: String,
      templateComponents: [Schema.Types.Mixed],
      quickReplies: [Schema.Types.Mixed],
      coordinates: Schema.Types.Mixed,
      payload: String,
    },

    status: {
      type: String,
      enum: ['sending', 'sent', 'delivered', 'read', 'failed'],
      default: 'sent',
    },

    sentByAgentId: String,
    isAutomated: { type: Boolean, default: false },
    automationRuleId: String,
    rawPlatformPayload: Schema.Types.Mixed,
  },
  { timestamps: true }
);

// Indexes
MessageSchema.index({ tenantId: 1, conversationId: 1, createdAt: -1 }); // message history
MessageSchema.index({ tenantId: 1, externalMessageId: 1, platform: 1 }, { unique: true, sparse: true }); // dedup
MessageSchema.index({ tenantId: 1, conversationId: 1, status: 1 });

export const Message = model<IMessage>('Message', MessageSchema);

import { Schema, model } from 'mongoose';
import { IInboxCustomer } from './customer_interface';

const InboxCustomerSchema = new Schema<IInboxCustomer>(
  {
    tenantId: { type: String, required: true },
    channelId: { type: Schema.Types.ObjectId, ref: 'Channel', required: true },
    platform: { type: String, required: true },
    externalId: { type: String, required: true },
    displayName: { type: String, required: true },
    profilePicUrl: String,
    email: String,
    phone: String,
    locale: String,
    timezone: String,
    tags: [{ type: String }],
    remarks: String,
    isSubscribed: { type: Boolean, default: true },

    externalIntegrationMetadata: {
      type: Map,
      of: String,
      default: {},
    },

    firstSeenAt: { type: Date, default: Date.now },
    lastSeenAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Indexes
InboxCustomerSchema.index({ tenantId: 1, platform: 1, externalId: 1 }, { unique: true });
InboxCustomerSchema.index({ tenantId: 1, tags: 1 });

export const InboxCustomer = model<IInboxCustomer>('InboxCustomer', InboxCustomerSchema);

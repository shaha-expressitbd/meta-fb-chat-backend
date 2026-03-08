import { Schema, model } from 'mongoose';
import { ITenant } from './tenant_interface';

// Helper for resetting usage automatically
const startOfNextMonth = () => {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth() + 1, 1);
};

const TenantSchema = new Schema<ITenant>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    ownerEmail: { type: String, required: true, unique: true },
    plan: {
      name: {
        type: String,
        enum: ['free', 'starter', 'growth', 'enterprise'],
        default: 'free'
      },
      maxChannels: { type: Number, default: 1 },
      maxMonthlyMessages: { type: Number, default: 500 },
      maxAgents: { type: Number, default: 1 },
    },
    usageCurrentMonth: {
      messagesSent: { type: Number, default: 0 },
      messagesReceived: { type: Number, default: 0 },
      resetAt: { type: Date, default: startOfNextMonth },
    },
    webhookEndpoints: [
      {
        url: String,
        secret: String,
        events: [String],
        isActive: Boolean,
      },
    ],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Tenant = model<ITenant>('Tenant', TenantSchema);

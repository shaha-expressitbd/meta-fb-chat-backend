import { Types } from 'mongoose';

export interface ITenantPlan {
  name: 'free' | 'starter' | 'growth' | 'enterprise';
  maxChannels: number;
  maxMonthlyMessages: number;
  maxAgents: number;
}

export interface ITenant {
  _id: Types.ObjectId;
  name: string;                    // "Acme Corp Inbox"
  slug: string;                    // "acme-corp" — URL-safe unique identifier
  ownerEmail: string;
  plan: ITenantPlan;
  usageCurrentMonth: {
    messagesSent: number;
    messagesReceived: number;
    resetAt: Date;
  };
  webhookEndpoints?: Array<{      // Tenant-defined outgoing webhooks
    url: string;
    secret: string;
    events: string[];             // ['message.received', 'conversation.created']
    isActive: boolean;
  }>;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

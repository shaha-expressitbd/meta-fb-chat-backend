import { Types } from 'mongoose';
import { ChannelPlatform } from '../channel/channel_interface';

export type ConversationStatus = 'open' | 'pending' | 'resolved' | 'bot_handled' | 'snoozed';

export interface IConversation {
  _id: Types.ObjectId;
  tenantId: string;
  channelId: Types.ObjectId;
  customerId: Types.ObjectId;    // local ref
  platform: ChannelPlatform;
  externalThreadId?: string;     // platform-specific thread ID if any

  status: ConversationStatus;
  assignedToAgentId?: string;    // local agent _id as string
  snoozedUntil?: Date;

  // Snapshot for list rendering (avoid full message lookup)
  lastMessagePreview: string;
  lastMessageAt: Date;
  unreadCount: number;
  isStarred: boolean;
  tags: string[];

  // ─── Generic Addon Linking ──────────────────────────────────
  externalIntegrationMetadata: Map<string, string>;

  createdAt: Date;
  updatedAt: Date;
}

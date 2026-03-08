import { Types } from 'mongoose';
import { ChannelPlatform } from '../channel/channel_interface';

export type MessageDirection = 'inbound' | 'outbound';
export type MessageContentType =
  | 'text' | 'image' | 'video' | 'audio'
  | 'file' | 'sticker' | 'location'
  | 'template' | 'quick_reply' | 'carousel'
  | 'get_started' | 'referral';

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

export interface IMessage {
  _id: Types.ObjectId;
  tenantId: string;
  conversationId: Types.ObjectId;
  channelId: Types.ObjectId;
  customerId: Types.ObjectId;
  platform: ChannelPlatform;
  externalMessageId?: string;    // deduplicate — unique per platform
  direction: MessageDirection;
  contentType: MessageContentType;
  content: {
    text?: string;
    caption?: string;
    mediaUrl?: string;
    mediaMimeType?: string;
    fileName?: string;
    fileSize?: number;
    templateName?: string;
    templateLanguage?: string;
    templateComponents?: object[];
    quickReplies?: Array<{ title: string; payload: string; imageUrl?: string }>;
    coordinates?: { lat: number; lng: number; label?: string };
    payload?: string;
  };
  status: MessageStatus;
  sentByAgentId?: string;        // null if inbound or automated
  isAutomated: boolean;
  automationRuleId?: string;     // which rule triggered this reply
  rawPlatformPayload?: object;
  createdAt: Date;
  updatedAt: Date;
}

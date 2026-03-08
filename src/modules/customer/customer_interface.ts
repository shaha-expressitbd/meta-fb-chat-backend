import { Types } from 'mongoose';
import { ChannelPlatform } from '../channel/channel_interface';

export interface IInboxCustomer {
  _id: Types.ObjectId;
  tenantId: string;
  channelId: Types.ObjectId;     // local ref
  platform: ChannelPlatform;
  externalId: string;            // PSID / WA phone / TG chat_id
  displayName: string;
  profilePicUrl?: string;
  email?: string;
  phone?: string;
  locale?: string;
  timezone?: string;
  tags: string[];
  remarks?: string;
  isSubscribed: boolean;         // marketing opt-in

  // ─── Generic Addon Linking ──────────────────────────────────
  externalIntegrationMetadata: Map<string, string>;

  firstSeenAt: Date;
  lastSeenAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

import { Types } from 'mongoose';

export type ChannelPlatform =
  | 'facebook_messenger'   // Phase 1 ✅
  | 'instagram'            // Phase 2
  | 'whatsapp_cloud'       // Phase 2
  | 'telegram'             // Phase 2
  | 'tiktok';              // Phase 2

export interface IChannel {
  _id: Types.ObjectId;
  tenantId: string;              // always indexed first
  platform: ChannelPlatform;
  name: string;                  // "My Fashion Page"
  externalPageId: string;        // FB Page ID / WA number / TG bot ID
  accessToken: string;           // Note: in a real app, this should be encrypted
  webhookVerifyToken: string;    // per-channel random token
  platformConfig: {
    metaAppId?: string;
    metaPixelId?: string;
    metaAdAccountId?: string;
    capiEnabled?: boolean;
    capiAccessToken?: string;
    waPhoneNumberId?: string;
    waBusinessAccountId?: string;
    tgBotUsername?: string;
    ttShopId?: string;
  };
  subscribedFields: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

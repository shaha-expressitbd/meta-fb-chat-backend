import { Schema, model } from 'mongoose';
import { IChannel } from './channel_interface';

const ChannelSchema = new Schema<IChannel>(
  {
    tenantId: { type: String, required: true },
    platform: {
      type: String,
      enum: ['facebook_messenger', 'instagram', 'whatsapp_cloud', 'telegram', 'tiktok'],
      required: true,
    },
    name: { type: String, required: true },
    externalPageId: { type: String, required: true },
    accessToken: { type: String, required: true }, // Should be AES-256 encrypted
    webhookVerifyToken: { type: String, required: true },
    platformConfig: {
      metaAppId: String,
      metaPixelId: String,
      metaAdAccountId: String,
      capiEnabled: { type: Boolean, default: false },
      capiAccessToken: String,
      waPhoneNumberId: String,
      waBusinessAccountId: String,
      tgBotUsername: String,
      ttShopId: String,
    },
    subscribedFields: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Indexes
ChannelSchema.index({ tenantId: 1 });
ChannelSchema.index({ tenantId: 1, platform: 1, externalPageId: 1 }, { unique: true });

export const Channel = model<IChannel>('Channel', ChannelSchema);

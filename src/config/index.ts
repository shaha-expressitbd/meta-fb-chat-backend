import dotenv from 'dotenv';
import path from 'path';

// Load .env variables
dotenv.config({ path: path.join(process.cwd(), '.env') });

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '4000', 10),
  db: {
    uri: process.env.MONGO_URI as string,
  },
  jwt: {
    secret: process.env.JWT_SECRET as string,
    expiresIn: process.env.JWT_EXPIRES_IN as string,
  },
  encryptionKey: process.env.ENCRYPTION_KEY as string,
  meta: {
    appId: process.env.META_APP_ID as string,
    appSecret: process.env.META_APP_SECRET as string,
    graphApiVersion: process.env.META_GRAPH_API_VERSION || 'v25.0',
  },
  cors: {
    // Splits comma separated string into an array for cors origin config
    allowedOrigins: (process.env.ALLOWED_ORIGINS || '').split(','),
  },
};

import mongoose from 'mongoose';
import app from './app';
import { config } from './config';

let server: any;

async function bootstrap() {
  try {
    // 1. Establish MongoDB Connection
    await mongoose.connect(config.db.uri);
    console.log('🛢️ Database connected successfully');

    // 2. Start HTTP Server
    server = app.listen(config.port, () => {
      console.log(`🚀 Server is running on port ${config.port}`);
    });
  } catch (error) {
    console.error('Failed to connect database', error);
    process.exit(1);
  }
}

bootstrap();

// Handle unhandled rejections to cleanly shut down server
process.on('unhandledRejection', (error) => {
  console.log('Unhandled Rejection detected, shutting down server...');
  if (server) {
    server.close(() => {
      console.error(error);
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.log('Uncaught Exception detected, shutting down...');
  console.error(error);
  process.exit(1);
});

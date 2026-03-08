import cors from 'cors';
import express, { Application, Request, Response } from 'express';
import { config } from './config';

const app: Application = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration supporting multiple origins based on environment variable
app.use(
  cors({
    origin: config.cors.allowedOrigins,
    credentials: true,
  })
);

// Basic health check route
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Omnichannel SaaS API is running smoothly',
  });
});

export default app;

import router from './routers';
app.use('/api/v1', router);

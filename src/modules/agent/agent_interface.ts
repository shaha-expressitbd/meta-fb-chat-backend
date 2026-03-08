import { Types } from 'mongoose';

export interface IAgent {
  _id: Types.ObjectId;
  tenantId: string;                // scoping key
  name: string;
  email: string;
  passwordHash: string;            // bcrypt hashed
  role: 'owner' | 'admin' | 'agent';
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

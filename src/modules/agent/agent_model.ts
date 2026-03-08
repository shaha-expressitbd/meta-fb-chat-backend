import { Schema, model } from 'mongoose';
import { IAgent } from './agent_interface';

const AgentSchema = new Schema<IAgent>(
  {
    tenantId: { type: String, required: true }, // scoping key
    name: { type: String, required: true },
    email: { type: String, required: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['owner', 'admin', 'agent'],
      default: 'agent',
    },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

// Agent must be unique by email within a tenant
AgentSchema.index({ tenantId: 1, email: 1 }, { unique: true });

export const Agent = model<IAgent>('Agent', AgentSchema);

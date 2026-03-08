import bcrypt from 'bcryptjs';
import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Agent } from '../modules/agent/agent_model';
import { Tenant } from '../modules/tenant/tenant_model';
import { generateToken } from '../utils/jwt';

const registerTenant = async (req: Request, res: Response) => {
  const session = await mongoose.startSession();
  try {
    session.startTransaction();
    const { tenantName, ownerName, email, password } = req.body;

    // 1. Check if email already exists
    const existingAgent = await Agent.findOne({ email }).session(session);
    if (existingAgent) {
      return res.status(400).json({ success: false, message: 'Email is already registered' });
    }

    // 2. Create Tenant
    // Generate a simple url-friendly slug
    const slug = tenantName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(Math.random() * 10000);

    const newTenant = new Tenant({
      name: tenantName,
      slug,
      ownerEmail: email,
      plan: { name: 'free', maxChannels: 1, maxMonthlyMessages: 500, maxAgents: 1 }
    });

    const savedTenant = await newTenant.save({ session });

    // 3. Create Admin/Owner Agent
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newAgent = new Agent({
      tenantId: savedTenant._id.toString(),
      name: ownerName,
      email,
      passwordHash,
      role: 'owner',
    });

    const savedAgent = await newAgent.save({ session });

    await session.commitTransaction();

    // 4. Generate JWT
    const token = generateToken({
      agentId: savedAgent._id.toString(),
      tenantId: savedTenant._id.toString(),
      role: savedAgent.role,
    });

    res.status(201).json({
      success: true,
      message: 'Tenant and owner account created successfully',
      data: {
        tenant: savedTenant,
        agent: {
          _id: savedAgent._id,
          name: savedAgent.name,
          email: savedAgent.email,
          role: savedAgent.role
        },
        token
      }
    });

  } catch (error: any) {
    await session.abortTransaction();
    res.status(500).json({ success: false, message: error.message || 'Internal server error' });
  } finally {
    session.endSession();
  }
};

const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const agent = await Agent.findOne({ email, isActive: true });
    if (!agent) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, agent.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Update last login
    agent.lastLoginAt = new Date();
    await agent.save();

    const token = generateToken({
      agentId: agent._id.toString(),
      tenantId: agent.tenantId.toString(),
      role: agent.role,
    });

    res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      data: {
        agent: {
          _id: agent._id,
          name: agent.name,
          email: agent.email,
          role: agent.role,
          tenantId: agent.tenantId
        },
        token
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Internal server error' });
  }
};

export const authController = {
  registerTenant,
  login
};

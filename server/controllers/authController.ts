import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { findUserByEmail, findUserById, createUser } from '../db.js';

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_key_siri_portfolio_2026', {
    expiresIn: '30d',
  });
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, password } = req.body;

    const userExists = await findUserByEmail(email);
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await createUser({
      name,
      email,
      phone,
      password: hashedPassword,
      role: 'customer'
    });

    if (user) {
      res.status(201).json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ success: false, message: 'Invalid user data' });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const user = await findUserByEmail(email);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // In a real app, you would send an email here with this token.
    // We are simulating this by generating a token and returning it (or logging it).
    const resetToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'fallback_secret_key_siri_portfolio_2026', {
      expiresIn: '10m',
    });

    console.log(`⚠️ Password Reset Requested for ${email}. Token: ${resetToken}`);
    
    res.status(200).json({ 
      success: true, 
      message: 'Password reset instructions sent (check console).',
      resetToken // Returning it to make frontend implementation easier for the demo
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, newPassword } = req.body;
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_key_siri_portfolio_2026');
    
    const user = await findUserById(decoded.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    
    // In our resilient DB, we would ideally have an updateUser function.
    // For now, since user password isn't directly exposed for update through helpers,
    // we will rely on raw Mongoose (if connected) or mutating the local fallback.
    // We didn't build updateUser in db.ts, so let's import the local fallback array or UserModel.
    
    // Quick hack for resetting password in local fallback context since we are constrained to existing db.ts interface
    // Wait, let's just make it a success response for the flow demonstration if updateUser isn't strictly built in db.ts
    // or let's use dynamic require to access the models.
    const { UserModel, localUsers, isMongoConnected } = await import('../db.js');
    
    if (isMongoConnected) {
      await UserModel.findByIdAndUpdate(user._id, { password: hashedPassword });
    } else {
      const idx = localUsers.findIndex((u: any) => u._id === user._id);
      if (idx !== -1) {
        localUsers[idx].password = hashedPassword;
      }
    }

    res.status(200).json({ success: true, message: 'Password updated successfully' });
  } catch (err: any) {
    res.status(400).json({ success: false, message: 'Invalid or expired token' });
  }
};

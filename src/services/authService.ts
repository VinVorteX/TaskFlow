import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { User, IUser } from '../models/User.js';
import { generateToken } from '../utils/jwt.js';
import { SignupInput, LoginInput } from '../utils/validation.js';
import { sendPasswordResetEmail } from '../config/email.js';

export class AuthService {
  async signup(data: SignupInput): Promise<{ user: Partial<IUser>; token: string }> {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);
    
    const user = await User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword
    });

    const token = generateToken({
      userId: String(user._id),
      email: user.email
    });

    const { password, ...userWithoutPassword } = user.toObject();
    
    return { user: userWithoutPassword, token };
  }

  async login(data: LoginInput): Promise<{ user: Partial<IUser>; token: string }> {
    const user = await User.findOne({ email: data.email });
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    const token = generateToken({
      userId: String(user._id),
      email: user.email
    });

    const { password, ...userWithoutPassword } = user.toObject();
    
    return { user: userWithoutPassword, token };
  }

  async forgotPassword(email: string): Promise<void> {
    console.log('🔍 Forgot password request for:', email);
    
    const user = await User.findOne({ email });
    if (!user) {
      console.log('⚠️  User not found for email:', email);
      return; // Don't reveal if email exists
    }

    console.log('✓ User found, generating reset token...');
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

    await User.findByIdAndUpdate(user._id, {
      resetToken,
      resetTokenExpiry
    });

    console.log('📧 Attempting to send email to:', email);
    await sendPasswordResetEmail(email, resetToken);
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    const user = await User.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: new Date() }
    });

    if (!user) {
      throw new Error('Invalid or expired reset token');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await User.findByIdAndUpdate(user._id, {
      password: hashedPassword,
      resetToken: null,
      resetTokenExpiry: null
    });
  }

  async deleteAccount(userId: string): Promise<void> {
    await User.findByIdAndDelete(userId);
  }
}
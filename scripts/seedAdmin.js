import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Admin } from '../models/adminSchema.js';

dotenv.config();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'tripit@gmail.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Tripit@123';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Admin';

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tripit');
    const existing = await Admin.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      console.log('Admin already exists:', ADMIN_EMAIL);
      process.exit(0);
      return;
    }
    await Admin.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD
    });
    console.log('Admin created:', ADMIN_EMAIL);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

seed();

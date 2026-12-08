import 'dotenv/config';
import bcrypt from 'bcryptjs';
import app from './app.js';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import { removeLegacyOrderIndex } from './utils/removeLegacyOrderIndex.js';

const port = process.env.PORT || 5000;

async function ensureAdminAccount() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in the backend environment');
  }
  if (password.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters');
  }

  const existing = await User.findOne({ email });
  const passwordHash = await bcrypt.hash(password, 12);
  if (!existing) {
    await User.create({
      name: process.env.ADMIN_NAME || 'Kavery Store Staff',
      email,
      password: passwordHash,
      role: 'admin',
      status: 'active'
    });
    console.log(`Default admin account created: ${email}`);
  } else {
    await User.updateOne(
      { _id: existing._id },
      { $set: { password: passwordHash, role: 'admin', status: 'active' } }
    );
    console.log('Configured admin account has been synchronized from the environment.');
  }
}

try {
  await connectDB();
  await removeLegacyOrderIndex();
  try {
    await Product.collection.dropIndex('slug_1');
  } catch {
    // index not present
  }
  await ensureAdminAccount();
  app.listen(port, () => console.log(`API running at http://localhost:${port}`));
} catch (e) {
  console.error('Server startup failed:', e.message);
  process.exit(1);
}

import mongoose from 'mongoose';

export async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI missing in backend/.env');
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  } catch (e) {
    if (/auth/i.test(e.message)) {
      throw new Error('MongoDB authentication failed - check the username/password inside MONGODB_URI in backend/.env (and the Atlas Database Access page).');
    }
    if (/ENOTFOUND|ECONNREFUSED|timed out|selection/i.test(e.message)) {
      throw new Error('Cannot reach MongoDB - check your internet and add your IP in Atlas > Network Access. (' + e.message + ')');
    }
    throw e;
  }
  console.log('MongoDB connected:', mongoose.connection.name);
}

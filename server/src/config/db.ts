import mongoose from 'mongoose';

export let isMongoConnected = false;

export const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/horology';
    
    // Set a short timeout of 2000ms to avoid blocking startup if MongoDB is not running
    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 2000,
    });
    
    isMongoConnected = true;
    console.log('✨ MongoDB connected successfully.');
  } catch (err: any) {
    isMongoConnected = false;
    console.log('⚠️  MongoDB connection failed. Falling back to local JSON file database mode.');
    console.log(`ℹ️  Local database location: ./data/db.json`);
  }
};

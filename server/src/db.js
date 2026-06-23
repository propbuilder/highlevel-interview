import mongoose from 'mongoose';

export async function connectDB(uri) {
  let hasConnectedOnce = false;
  mongoose.connection.on('connected', () => {
    if (!hasConnectedOnce) {
      console.log('[db] MongoDB connected');
      hasConnectedOnce = true;
    } else {
      console.log('[db] MongoDB reconnected');
    }
  });
  mongoose.connection.on('error', (err) => {
    console.error('[db] MongoDB connection error:', err.message);
  });

  await mongoose.connect(uri);
  return mongoose.connection;
}

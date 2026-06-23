import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './db.js';

const PORT = process.env.PORT || 5050;
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/highlevel';

async function start() {
  try {
    await connectDB(MONGODB_URI);
    const app = createApp();
    app.listen(PORT, () => {
      console.log(`[server] listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[server] failed to start:', err.message);
    process.exit(1);
  }
}

start();

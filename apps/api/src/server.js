import 'dotenv/config';
import cors from '@fastify/cors';
import Fastify from 'fastify';
import { MongoClient } from 'mongodb';
import { createClient } from 'redis';

const fastify = Fastify({
  logger: true,
});

// MongoDB connection
const mongoClient = new MongoClient(
  process.env.MONGODB_URI ||
    'mongodb://admin:password123@localhost:27017/myapp?authSource=admin'
);

// Redis connection
const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

// Register CORS
await fastify.register(cors, {
  origin: true,
  credentials: true,
});

// Connect to databases
async function connectDatabases() {
  try {
    await mongoClient.connect();
    console.log('Connected to MongoDB');

    await redisClient.connect();
    console.log('Connected to Redis');
  } catch (err) {
    console.error('Database connection error:', err);
    process.exit(1);
  }
}

// Health check endpoint
fastify.get('/health', async (request, reply) => {
  let mongoStatus = 'disconnected';
  let redisStatus = 'disconnected';

  try {
    if (mongoClient.topology && mongoClient.topology.isConnected()) {
      mongoStatus = 'connected';
    }
  } catch (e) {
    mongoStatus = 'error';
  }

  try {
    await redisClient.ping();
    redisStatus = 'connected';
  } catch (e) {
    redisStatus = 'error';
  }

  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    databases: {
      mongodb: mongoStatus,
      redis: redisStatus,
    },
  };
});

// API routes
fastify.get('/api', async (request, reply) => {
  return {
    message: 'Hello from Fastify API!',
    timestamp: new Date().toISOString(),
  };
});

// Test MongoDB endpoint
fastify.get('/api/test-mongo', async (request, reply) => {
  try {
    const db = mongoClient.db();
    const collection = db.collection('test');
    const result = await collection.insertOne({
      message: 'Test document',
      timestamp: new Date(),
    });
    return { success: true, insertedId: result.insertedId };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

// Test Redis endpoint
fastify.get('/api/test-redis', async (request, reply) => {
  try {
    const key = 'test-key';
    const value = 'Hello from Redis!';
    await redisClient.set(key, value);
    const retrieved = await redisClient.get(key);
    return { success: true, key, value: retrieved };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

// Start server
const start = async () => {
  try {
    await connectDatabases();
    const port = process.env.PORT || 3001;
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`Server running on port ${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();

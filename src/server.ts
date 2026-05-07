import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import jwt from '@fastify/jwt';
import websocket from '@fastify/websocket';
import Redis from 'ioredis';
import { Pool } from 'pg';

// Core Fastify instance with Pino logging disabled for peak benchmarking (enable in prod)
export const fastify = Fastify({ logger: false });

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
const pool = new Pool({ connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/mobile_db' });

async function buildServer() {
  await fastify.register(cors);
  await fastify.register(helmet);
  await fastify.register(rateLimit, { max: 100, timeWindow: '1 minute', redis });
  await fastify.register(jwt, { secret: process.env.JWT_SECRET || 'supersecret' });
  await fastify.register(websocket);

  fastify.get('/api/health', async () => {
    return { status: 'ok', latency: 'expected sub-10ms' };
  });

  // Example cached query (simulating activity feed)
  fastify.get('/api/feed', async (request, reply) => {
    const cacheKey = 'feed:recent';
    const cached = await redis.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
    
    // Simulating DB call with pool
    const { rows } = await pool.query('SELECT 1 as data'); // Replace with actual feed query
    await redis.set(cacheKey, JSON.stringify(rows), 'EX', 10);
    return rows;
  });

  fastify.get('/ws/notifications', { websocket: true }, (connection, req) => {
    connection.socket.on('message', message => {
      // Handle Real-time notifications
      connection.socket.send('Notification received: ' + message);
    });
  });

  return fastify;
}

buildServer().then(server => {
  server.listen({ port: 3004, host: '0.0.0.0' }, (err, address) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`Server listening on ${address}`);
  });
});



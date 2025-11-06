'use client';

import { useCallback, useEffect, useState } from 'react';
import { getApiInfo, getHealth, testMongo, testRedis } from '../src/lib/api';

export default function Home() {
  const [health, setHealth] = useState<any>(null);
  const [apiInfo, setApiInfo] = useState<any>(null);
  const [mongoResult, setMongoResult] = useState<any>(null);
  const [redisResult, setRedisResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchHealth = useCallback(async () => {
    const result = await getHealth();
    setHealth(result);
  }, []);

  const fetchApiInfo = useCallback(async () => {
    const result = await getApiInfo();
    setApiInfo(result);
  }, []);

  useEffect(() => {
    // Fetch initial data
    fetchHealth();
    fetchApiInfo();
  }, [fetchHealth, fetchApiInfo]);

  const testMongoConnection = async () => {
    setLoading(true);
    const result = await testMongo();
    setMongoResult(result);
    setLoading(false);
  };

  const testRedisConnection = async () => {
    setLoading(true);
    const result = await testRedis();
    setRedisResult(result);
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>MyStocksApp - Turborepo Project</h1>
      <p>
        This is a Next.js frontend connected to a Fastify API with MongoDB and
        Redis.
      </p>

      <div style={{ marginTop: '2rem' }}>
        <h2>System Health</h2>
        {health ? (
          <div
            style={{
              background: '#f0f0f0',
              padding: '1rem',
              borderRadius: '8px',
            }}
          >
            <p>
              <strong>Status:</strong> {health.status}
            </p>
            <p>
              <strong>Timestamp:</strong> {health.timestamp}
            </p>
            {health.databases && (
              <div>
                <p>
                  <strong>MongoDB:</strong> {health.databases.mongodb}
                </p>
                <p>
                  <strong>Redis:</strong> {health.databases.redis}
                </p>
              </div>
            )}
          </div>
        ) : (
          <p>Loading health status...</p>
        )}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>API Information</h2>
        {apiInfo ? (
          <div
            style={{
              background: '#f0f0f0',
              padding: '1rem',
              borderRadius: '8px',
            }}
          >
            <p>
              <strong>Message:</strong> {apiInfo.message}
            </p>
            <p>
              <strong>Timestamp:</strong> {apiInfo.timestamp}
            </p>
          </div>
        ) : (
          <p>Loading API info...</p>
        )}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Database Tests</h2>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <button
            type="button"
            onClick={testMongoConnection}
            disabled={loading}
            style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}
          >
            Test MongoDB Connection
          </button>
          <button
            type="button"
            onClick={testRedisConnection}
            disabled={loading}
            style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}
          >
            Test Redis Connection
          </button>
        </div>

        {mongoResult && (
          <div
            style={{
              background: mongoResult.success ? '#d4edda' : '#f8d7da',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '1rem',
            }}
          >
            <h3>MongoDB Test Result:</h3>
            <p>
              <strong>Success:</strong> {mongoResult.success ? 'Yes' : 'No'}
            </p>
            {mongoResult.insertedId && (
              <p>
                <strong>Inserted ID:</strong> {mongoResult.insertedId}
              </p>
            )}
            {mongoResult.error && (
              <p>
                <strong>Error:</strong> {mongoResult.error}
              </p>
            )}
          </div>
        )}

        {redisResult && (
          <div
            style={{
              background: redisResult.success ? '#d4edda' : '#f8d7da',
              padding: '1rem',
              borderRadius: '8px',
            }}
          >
            <h3>Redis Test Result:</h3>
            <p>
              <strong>Success:</strong> {redisResult.success ? 'Yes' : 'No'}
            </p>
            {redisResult.key && (
              <p>
                <strong>Key:</strong> {redisResult.key}
              </p>
            )}
            {redisResult.value && (
              <p>
                <strong>Value:</strong> {redisResult.value}
              </p>
            )}
            {redisResult.error && (
              <p>
                <strong>Error:</strong> {redisResult.error}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function fetchAPI(endpoint) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API fetch error:', error);
    return { error: error.message };
  }
}

export async function getHealth() {
  return fetchAPI('/health');
}

export async function getApiInfo() {
  return fetchAPI('/api');
}

export async function testMongo() {
  return fetchAPI('/api/test-mongo');
}

export async function testRedis() {
  return fetchAPI('/api/test-redis');
}

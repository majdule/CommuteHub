import redis from './redis'

const DEFAULT_TTL = 300

export async function getCached<T>(key: string): Promise<T | null> {
  const data = await redis.get(key)
  return data ? JSON.parse(data) : null
}

export async function setCache(key: string, value: unknown, ttl = DEFAULT_TTL): Promise<void> {
  await redis.setex(key, ttl, JSON.stringify(value))
}

export async function invalidateCache(pattern: string): Promise<void> {
  const keys = await redis.keys(pattern)
  if (keys.length > 0) {
    await redis.del(...keys)
  }
}

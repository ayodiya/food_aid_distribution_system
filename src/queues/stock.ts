import type { Redis } from "ioredis";
import { connection } from "./redis.ts";

// Cast BullMQ connection to ioredis client
const redis = connection as unknown as Redis;

// Food stock keys in Redis
const STOCK_KEY = "food_stock";

export async function setStock(amount: number) {
  await redis.set(STOCK_KEY, amount.toString());
}

export async function getStock(): Promise<number> {
  const value = await redis.get(STOCK_KEY);
  return value ? Number(value) : 0;
}

/**
 * Attempt to allocate food atomically
 */
export async function allocateFood(amount: number): Promise<boolean> {
  while (true) {
    await redis.watch(STOCK_KEY);

    const current = await redis.get(STOCK_KEY);
    const stock = current ? Number(current) : 0;

    if (stock < amount) {
      await redis.unwatch();
      return false;
    }

    const tx = redis.multi();
    tx.set(STOCK_KEY, (stock - amount).toString());

    const result = await tx.exec();

    if (result !== null) {
      return true; // success
    }
  }
}

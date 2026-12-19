// =====================================================================
// SIMPLE DATABASE for orders, reservations and messages.
//
// Online (Vercel): connect a free "Upstash Redis" database from the
// Vercel Marketplace. Vercel adds KV_REST_API_URL + KV_REST_API_TOKEN
// automatically and the data is saved there.
//
// On your computer (no database set): data is saved in the .data folder.
// =====================================================================

import { promises as fs } from "fs";
import path from "path";
import os from "os";

export type OrderStatus = "new" | "preparing" | "ready" | "completed" | "cancelled";
export type ReservationStatus = "pending" | "confirmed" | "cancelled";

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  type: "pickup" | "delivery";
  customer: { name: string; phone: string; email: string; address?: string };
  time: string;
  notes: string;
  items: { id: string; name: string; price: number; qty: number }[];
  subtotal: number;
  tax: number;
  delivery: number;
  total: number;
};

export type Reservation = {
  id: string;
  createdAt: string;
  status: ReservationStatus;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
};

export type Message = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
};

type Collections = { orders: Order; reservations: Reservation; messages: Message };
export type CollectionName = keyof Collections;

// ---------- Which storage are we using? ----------
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const useRedis = Boolean(REDIS_URL && REDIS_TOKEN);

const DATA_DIR = process.env.VERCEL ? path.join(os.tmpdir(), "holloway-data") : path.join(process.cwd(), ".data");

export function storageMode() {
  return useRedis ? "database" : process.env.VERCEL ? "temporary" : "local-file";
}

// ---------- Redis (online) ----------
async function redis(command: (string | number)[]) {
  const res = await fetch(REDIS_URL as string, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Database error ${res.status}`);
  const data = await res.json();
  return data.result;
}

// ---------- Read / write a whole list ----------
async function readList<K extends CollectionName>(name: K): Promise<Collections[K][]> {
  try {
    if (useRedis) {
      const raw = await redis(["GET", `holloway:${name}`]);
      return raw ? JSON.parse(raw) : [];
    }
    const raw = await fs.readFile(path.join(DATA_DIR, `${name}.json`), "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeList<K extends CollectionName>(name: K, list: Collections[K][]) {
  if (useRedis) {
    await redis(["SET", `holloway:${name}`, JSON.stringify(list)]);
    return;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(path.join(DATA_DIR, `${name}.json`), JSON.stringify(list, null, 2));
}

// ---------- Public helpers ----------
export async function getAll<K extends CollectionName>(name: K) {
  return readList(name);
}

export async function getOne<K extends CollectionName>(name: K, id: string) {
  const list = await readList(name);
  return list.find((row) => row.id === id) ?? null;
}

export async function addOne<K extends CollectionName>(name: K, row: Collections[K]) {
  const list = await readList(name);
  list.unshift(row); // newest first
  await writeList(name, list.slice(0, 2000));
  return row;
}

export async function updateOne<K extends CollectionName>(name: K, id: string, changes: Partial<Collections[K]>) {
  const list = await readList(name);
  const index = list.findIndex((row) => row.id === id);
  if (index === -1) return null;
  list[index] = { ...list[index], ...changes };
  await writeList(name, list);
  return list[index];
}

// Short, readable id like "HG-4K7P2"
export function makeId(prefix: string) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${code}`;
}

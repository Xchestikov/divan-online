import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

import { Lead, LeadStatus, Order } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filePath: string): Promise<T[]> {
  await ensureDataDir();

  try {
    const content = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(content);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    const err = error as NodeJS.ErrnoException;

    if (err.code === "ENOENT") {
      await fs.writeFile(filePath, "[]", "utf-8");
      return [];
    }

    throw error;
  }
}

async function writeJsonFile<T>(filePath: string, rows: T[]) {
  await ensureDataDir();
  await fs.writeFile(filePath, JSON.stringify(rows, null, 2), "utf-8");
}

export async function listLeads() {
  const leads = await readJsonFile<Lead>(LEADS_FILE);
  return leads.sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1));
}

export async function createLead(
  payload: Omit<Lead, "id" | "status" | "createdAt">,
): Promise<Lead> {
  const leads = await readJsonFile<Lead>(LEADS_FILE);

  const lead: Lead = {
    ...payload,
    id: randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  await writeJsonFile(LEADS_FILE, [lead, ...leads]);

  return lead;
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  const leads = await readJsonFile<Lead>(LEADS_FILE);
  const lead = leads.find((item) => item.id === id);

  if (!lead) {
    return null;
  }

  lead.status = status;
  await writeJsonFile(LEADS_FILE, leads);

  return lead;
}

export async function listOrders() {
  const orders = await readJsonFile<Order>(ORDERS_FILE);
  return orders.sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1));
}

export async function createOrder(
  payload: Omit<Order, "id" | "createdAt" | "status">,
): Promise<Order> {
  const orders = await readJsonFile<Order>(ORDERS_FILE);

  const order: Order = {
    ...payload,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };

  await writeJsonFile(ORDERS_FILE, [order, ...orders]);

  return order;
}

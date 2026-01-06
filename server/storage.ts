import { db } from "./db";
import {
  entries,
  type Entry,
  type InsertEntry,
  type UpdateEntryRequest,
} from "@shared/schema";
import { eq, and, gte, lte } from "drizzle-orm";

export interface IStorage {
  getEntries(params?: { type?: string; from?: string; to?: string }): Promise<Entry[]>;
  getEntry(id: number): Promise<Entry | undefined>;
  createEntry(entry: InsertEntry): Promise<Entry>;
  updateEntry(id: number, updates: UpdateEntryRequest): Promise<Entry>;
  deleteEntry(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getEntries(params?: { type?: string; from?: string; to?: string }): Promise<Entry[]> {
    const conditions = [];
    if (params?.type) {
      conditions.push(eq(entries.type, params.type));
    }
    if (params?.from) {
      conditions.push(gte(entries.entryDate, params.from));
    }
    if (params?.to) {
      conditions.push(lte(entries.entryDate, params.to));
    }

    if (conditions.length > 0) {
      return await db.select().from(entries).where(and(...conditions)).orderBy(entries.entryDate);
    }
    
    return await db.select().from(entries).orderBy(entries.entryDate);
  }

  async getEntry(id: number): Promise<Entry | undefined> {
    const [entry] = await db.select().from(entries).where(eq(entries.id, id));
    return entry;
  }

  async createEntry(insertEntry: InsertEntry): Promise<Entry> {
    const [entry] = await db.insert(entries).values(insertEntry).returning();
    return entry;
  }

  async updateEntry(id: number, updates: UpdateEntryRequest): Promise<Entry> {
    const [updated] = await db
      .update(entries)
      .set(updates)
      .where(eq(entries.id, id))
      .returning();
    return updated;
  }

  async deleteEntry(id: number): Promise<void> {
    await db.delete(entries).where(eq(entries.id, id));
  }
}

export const storage = new DatabaseStorage();

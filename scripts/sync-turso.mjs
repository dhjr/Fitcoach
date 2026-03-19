import { createClient } from '@libsql/client';
import * as dotenv from 'dotenv';
import * as fs from 'fs';

dotenv.config();

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
  console.error('Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN in .env');
  process.exit(1);
}

const client = createClient({ url, authToken });

const schema = `
CREATE TABLE IF NOT EXISTS "Workout" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "activityType" TEXT NOT NULL,
    "duration" INTEGER NOT NULL,
    "date" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS "ChatMessage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "role" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
`;

async function sync() {
  try {
    console.log('Syncing schema to Turso...');
    // We split by ; and filter out empty strings to run statements one by one
    const statements = schema.split(';').map(s => s.trim()).filter(s => s.length > 0);
    
    for (const statement of statements) {
      await client.execute(statement);
    }
    
    console.log('Successfully synced schema to Turso!');
  } catch (error) {
    console.error('Error syncing to Turso:', error);
  } finally {
    process.exit(0);
  }
}

sync();

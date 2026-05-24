import 'dotenv/config'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'

import { users } from './drizzle/schema'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined')
}

// Disable prefetch as it is not supported for transaction pool mode.
const client = postgres(connectionString, { prepare: false })
const db = drizzle(client)

const allUsers = await db.select().from(users)

console.log(allUsers)
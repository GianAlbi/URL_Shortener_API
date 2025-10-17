// Import and immediately load environment variables from .env file
// This makes all variables in .env available in process.env
import 'dotenv/config';

// Import drizzle function from drizzle-orm for PostgreSQL
// Drizzle is a type-safe ORM for TypeScript and JavaScript
import { drizzle } from 'drizzle-orm/node-postgres';

// ---------------------------------------------------------------------------------------------
// DATABASE CONNECTION SETUP
// ---------------------------------------------------------------------------------------------

// Create and export a database connection instance using drizzle
// process.env.DATABASE_URL contains the PostgreSQL connection string from environment variables
// Example DATABASE_URL: "postgresql://username:password@localhost:5432/database_name"
export const db = drizzle(process.env.DATABASE_URL);

// ---------------------------------------------------------------------------------------------
// DEFAULT EXPORT
// ---------------------------------------------------------------------------------------------

// Export the database connection as default export
// This allows importing with: import db from './db';
export default db;
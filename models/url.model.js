// Import database schema definition utilities from Drizzle ORM for PostgreSQL
// These are used to define table structure, column types, and constraints
import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core";

// Import the users table definition to establish foreign key relationship
// This allows linking URLs to specific users in the database
import { usersTable } from "./user.model.js";

// ---------------------------------------------------------------------------------------------
// URLS TABLE DEFINITION
// This table stores shortened URL information and their relationships to users
// ---------------------------------------------------------------------------------------------

// Define the 'urls' table in PostgreSQL database
export const urlsTable = pgTable('urls', {
    // Primary key column - unique identifier for each URL record
    // Uses UUID type with random default value for better distribution and security
    id: uuid('id').primaryKey().defaultRandom(),

    // Short code column - the shortened identifier used in the short URL
    // Example: "abc123" in https://short.url/abc123
    // varchar with length limit of 155 characters, must be unique and not null
    shortCode: varchar('code',{ length: 155 }).notNull().unique(),
    
    // Target URL column - the original long URL that the short code redirects to
    // Uses text type to accommodate URLs of any length
    targetURL: text('target_url').notNull(),

    // -----------------------------------------------------------------------------------------
    // FOREIGN KEY RELATIONSHIP
    // Links each URL to a specific user who created it
    // -----------------------------------------------------------------------------------------

    // Foreign key column - references the id column in the users table
    // This establishes a many-to-one relationship (many URLs can belong to one user)
    userId: uuid('user_id').references(() => usersTable.id).notNull(),

    // -----------------------------------------------------------------------------------------
    // TIMESTAMP COLUMNS
    // Track when URLs are created and updated for auditing and analytics
    // -----------------------------------------------------------------------------------------

    // Created at timestamp - automatically set to current time when record is created
    createdAt: timestamp('created_at').defaultNow(),
    
    // Updated at timestamp - automatically updated to current time when record is modified
    // The $onUpdate function triggers on every update to this record
    updatedAt: timestamp('updated_at').defaultNow().$onUpdate(() => new Date()),
});
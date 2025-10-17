// Import database schema definition utilities from Drizzle ORM for PostgreSQL
// These utilities help define table structure, column types, and constraints
import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core";

// ---------------------------------------------------------------------------------------------
// USERS TABLE DEFINITION
// This table stores user account information and authentication data
// ---------------------------------------------------------------------------------------------

// Define the 'users' table in PostgreSQL database
export const usersTable = pgTable('users', {
    // -----------------------------------------------------------------------------------------
    // PRIMARY IDENTIFIER
    // -----------------------------------------------------------------------------------------
    
    // Primary key column - unique identifier for each user
    // Uses UUID type with random default value for better security and distribution
    id: uuid('id').primaryKey().defaultRandom(),
    
    // -----------------------------------------------------------------------------------------
    // PERSONAL INFORMATION COLUMNS
    // -----------------------------------------------------------------------------------------
    
    // User's first name - required field with maximum length of 55 characters
    firstname: varchar('first_name', { length: 55 }).notNull(), // ✅ Required field
    
    // User's last name - optional field with maximum length of 55 characters
    lastname: varchar('last_name', { length: 55 }), // Optional field

    // -----------------------------------------------------------------------------------------
    // AUTHENTICATION & SECURITY COLUMNS
    // -----------------------------------------------------------------------------------------
    
    // User's email address - required, unique, with maximum length of 255 characters
    // Used for login and communication, must be unique across all users
    email: varchar('email', { length: 255 }).notNull().unique(),
    
    // Hashed password - stores the encrypted password for user authentication
    // Uses text type to accommodate various hashing algorithm outputs
    password: text('password').notNull(),
    
    // Salt value - used in password hashing to enhance security
    // Prevents rainbow table attacks by making each hash unique even for same passwords
    salt: text('salt').notNull(),

    // -----------------------------------------------------------------------------------------
    // TIMESTAMP COLUMNS FOR AUDITING
    // -----------------------------------------------------------------------------------------
    
    // Created at timestamp - automatically set to current time when user account is created
    createdAt: timestamp('created_at').defaultNow(),
    
    // Updated at timestamp - automatically updated to current time when user record is modified
    // The $onUpdate function automatically triggers on every update to this record
    updatedAt: timestamp('updated_at').defaultNow().$onUpdate(() => new Date())
});
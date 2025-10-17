// Import and immediately load environment variables from .env file
// This makes DATABASE_URL available from environment variables
import 'dotenv/config';

// Import defineConfig function from Drizzle Kit for configuration
// Drizzle Kit is a CLI tool for database migrations and schema management
import { defineConfig } from 'drizzle-kit';

// ---------------------------------------------------------------------------------------------
// DRIZZLE KIT CONFIGURATION
// This configuration file tells Drizzle Kit how to interact with the database
// Used for generating migrations, pushing schema changes, and introspection
// ---------------------------------------------------------------------------------------------

// Export the configuration object as default export
export default defineConfig({ 
    // Output directory for generated migration files
    // Drizzle will store SQL migration files in ./drizzle folder
    out: './drizzle',
    
    // Path to the schema definition file
    // This file contains all table definitions and relationships
    schema: './models/index.js',
    
    // Database dialect specification
    // Tells Drizzle we're using PostgreSQL database
    dialect: 'postgresql',
    
    // Database connection credentials
    dbCredentials: {
        // Connection URL for PostgreSQL database
        // Retrieved from environment variables for security
        // Format: postgresql://username:password@host:port/database_name
        url: process.env.DATABASE_URL,
    },
 });
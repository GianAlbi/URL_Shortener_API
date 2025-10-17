// Import Zod library for runtime type validation and schema definition
// Zod ensures type safety and data validation at runtime
import { z } from 'zod';

// ---------------------------------------------------------------------------------------------
// JWT TOKEN PAYLOAD VALIDATION SCHEMA
// Defines the structure and validation rules for JWT token payloads
// This ensures tokens contain the required data in the correct format
// ---------------------------------------------------------------------------------------------

// Create validation schema for JWT token payload
// This schema validates the data that gets embedded in JWT tokens
export const userTokenSchema = z.object({
    // User ID field - required string that identifies the user
    // This is the minimal data needed to identify a user in the system
    id: z.string(),  // Must be a non-empty string representing user ID
    
});

// ---------------------------------------------------------------------------------------------
// DEFAULT EXPORT
// ---------------------------------------------------------------------------------------------

// Export the schema as default export for convenient importing
// Other files can import this as: import userTokenSchema from './token.validation.js';
export default userTokenSchema;
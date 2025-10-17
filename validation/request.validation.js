// Import Zod library for runtime type validation and schema definition
// Zod provides type-safe validation for JavaScript/TypeScript
import { z } from 'zod';

// ---------------------------------------------------------------------------------------------
// USER REGISTRATION VALIDATION SCHEMA
// Validates request body for user signup endpoint
// ---------------------------------------------------------------------------------------------

// Defines validation rules for user registration request body
export const signupPostRequestBodySchema = z.object({
    // First name field - required string
    firstname: z.string(),
    
    // Last name field - optional string (user may not provide last name)
    lastname: z.string().optional(),
    
    // Email field - required with format validation
    email: z.string()
     .min(1, "Email is required")  // Must not be empty string
     .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {message: "Invalid email address" }),  // Must match email pattern
    
    // Password field - required with minimum length requirement
    password: z.string().min(3),  // Must be at least 3 characters long
});

// ---------------------------------------------------------------------------------------------
// USER LOGIN VALIDATION SCHEMA
// Validates request body for user login endpoint
// ---------------------------------------------------------------------------------------------

// Defines validation rules for user login request body
export const loginPostRequestBodySchema = z.object({
    // Email field - same validation as signup for consistency
    email: z.string()
     .min(1, "Email is required")  // Must not be empty
     .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {message: "Invalid email address" }),  // Valid email format required
    
    // Password field - same minimum length requirement as signup
    password: z.string().min(3),  // Must be at least 3 characters
});

// ---------------------------------------------------------------------------------------------
// URL SHORTENING VALIDATION SCHEMA
// Validates request body for URL shortening endpoint
// ---------------------------------------------------------------------------------------------

// Defines validation rules for URL shortening request body
export const shortenPostRequestBodySchema = z.object({
    // URL field - required with format validation
    url: z.string()
        .min(1, "URL is required")  // Must not be empty string
        .regex(/^https?:\/\/.+\..+/, { 
            message: "Invalid URL format"  // Must match http/https URL pattern
        }),
    
    // Custom code field - optional custom short code
    code: z.string().optional()  // User can provide custom short code or leave empty
});
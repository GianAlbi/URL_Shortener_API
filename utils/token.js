// Import and immediately load environment variables from .env file
// This makes JWT_SECRET available from environment variables
import 'dotenv/config'

// Import jsonwebtoken library for creating and verifying JWT tokens
import jwt from 'jsonwebtoken'

// Import validation schema to validate token payload structure
import userTokenSchema from '../validation/token.validation.js';

// ---------------------------------------------------------------------------------------------
// CONFIGURATION
// ---------------------------------------------------------------------------------------------

// Get JWT secret key from environment variables for token signing and verification
// This secret should be kept secure and never exposed in code
const JWT_SECRET = process.env.JWT_SECRET;

// ---------------------------------------------------------------------------------------------
// TOKEN CREATION FUNCTION - Generate new JWT token
// ---------------------------------------------------------------------------------------------

/**
 * Creates a signed JWT token with validated payload
 * Used for user authentication and session management
 * 
 * @param {Object} payload - Data to include in the token (typically user ID)
 * @returns {Promise<string>} Signed JWT token
 * @throws {Error} If payload validation fails
 */
export async function createUserToken(payload){
    // Validate the payload against the token schema to ensure correct structure
    // safeParseAsync validates without throwing errors, returns result object
    const validationResult = await userTokenSchema.safeParseAsync(payload);

    // If payload validation fails, throw error with validation message
    if (validationResult.error) throw new Error(validationResult.error.message);

    // Extract validated data from successful validation result
    const payloadValidatedData = validationResult.data

    // Create signed JWT token using the validated payload and secret key
    // jwt.sign() automatically adds issued at (iat) timestamp
    const token = jwt.sign(payloadValidatedData, JWT_SECRET)

    // Return the generated token to be sent to client
    return token;
};

// ---------------------------------------------------------------------------------------------
// TOKEN VALIDATION FUNCTION - Verify existing JWT token
// ---------------------------------------------------------------------------------------------

/**
 * Verifies and decodes a JWT token
 * Used to authenticate requests by validating tokens from clients
 * 
 * @param {string} token - JWT token to verify
 * @returns {Object|null} Decoded token payload if valid, null if invalid/expired
 */
export function validateUserToken(token) {
  try {
    // Verify token signature and decode payload using JWT secret
    // jwt.verify() checks signature and expiration automatically
    const payload = jwt.verify(token, JWT_SECRET);
    
    // Return decoded payload if token is valid
    return payload;
  } catch (error) {
    // If token is invalid, expired, or malformed, return null
    // This prevents throwing errors and allows graceful handling
    return null;
  }
}
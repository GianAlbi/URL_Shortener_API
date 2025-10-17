// Import Node.js crypto module for cryptographic operations
// randomBytes generates cryptographically secure random data
// createHmac creates Hash-based Message Authentication Code for secure hashing
import { randomBytes, createHmac } from 'crypto';

// ---------------------------------------------------------------------------------------------
// PASSWORD HASHING FUNCTION
// This function securely hashes passwords using HMAC with SHA-256 and salt
// ---------------------------------------------------------------------------------------------

/**
 * Securely hashes a password using HMAC-SHA256 with salt
 * Can generate new salt or use existing salt for password verification
 * 
 * @param {string} password - The plain text password to hash
 * @param {string} [userSalt] - Optional existing salt (for password verification)
 * @returns {Object} Object containing the salt and hashed password
 */
export function hashPasswordWithSalt(password, userSalt = undefined){
    // -----------------------------------------------------------------------------------------
    // SALT GENERATION OR REUSE
    // -----------------------------------------------------------------------------------------
    
    // Generate new random salt if not provided, otherwise use existing salt
    // For new user registration: generate new salt
    // For login verification: use stored salt from database
    const salt = userSalt ?? randomBytes(256).toString('hex');

    // -----------------------------------------------------------------------------------------
    // PASSWORD HASHING PROCESS
    // -----------------------------------------------------------------------------------------
    
    // Create HMAC (Hash-based Message Authentication Code) using SHA-256 algorithm
    // HMAC provides additional security by combining the password with the salt
    const hashedPassword = createHmac('sha256', salt)  // Initialize HMAC with salt as key
        .update(password)      // Add the password to the HMAC
        .digest('hex');        // Generate final hash and convert to hexadecimal string

    // -----------------------------------------------------------------------------------------
    // RETURN RESULTS
    // -----------------------------------------------------------------------------------------
    
    // Return both the salt and hashed password
    // The salt must be stored in database to verify passwords later
    return { salt, password: hashedPassword }
}
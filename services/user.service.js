// Import database connection instance for executing queries
import { db } from '../db/index.js';

// Import users table definition to query the users table
import { usersTable } from '../models/user.model.js';

// Import Drizzle ORM query operators for building database conditions
import { eq, and, or, like } from 'drizzle-orm';

// ---------------------------------------------------------------------------------------------
// USER SERVICE FUNCTION - Get User by Email
// This function retrieves a user from the database using their email address
// ---------------------------------------------------------------------------------------------

/**
 * Finds and returns a user by their email address
 * Used for authentication, login, and checking for existing users
 * 
 * @param {string} email - The email address to search for
 * @returns {Promise<Object|null>} User object if found, null if not found
 */
export async function getUserByEmail(email){
    // Execute database query to find user by email
    // Using array destructuring to get the first result from the returned array
    const [existingUser] = await db
            // Select specific columns to return (excludes sensitive timestamps)
            .select({
                id: usersTable.id,           // User's unique identifier
                firstname: usersTable.firstname,  // User's first name
                lastname: usersTable.lastname,    // User's last name
                email: usersTable.email,          // User's email address
                salt: usersTable.salt,            // Password salt for hashing verification
                password: usersTable.password,    // Hashed password for authentication
            })
            // Specify the table to query (users table)
            .from(usersTable)
            // Add WHERE condition to filter by exact email match
            // eq() creates an equality condition: usersTable.email = email
            .where(eq(usersTable.email, email));
    
    // Return the found user object or undefined if no user found
    // In JavaScript, array destructuring returns undefined for missing elements
    return existingUser;
}
// Import Express framework to create router and handle HTTP requests
import express from 'express';

// Import database connection instance for executing queries
import { db } from '../db/index.js';

// Import users table definition for database operations
import { usersTable } from '../models/index.js';

// Import validation schemas for request body validation
import { signupPostRequestBodySchema, loginPostRequestBodySchema } from '../validation/request.validation.js';

// Import password hashing utility for secure password storage
import { hashPasswordWithSalt } from '../utils/hash.js';

// Import user service function to check for existing users
import { getUserByEmail } from '../services/user.service.js';

// Import token creation utility for JWT generation
import { createUserToken } from '../utils/token.js';

// ---------------------------------------------------------------------------------------------
// ROUTER INITIALIZATION
// ---------------------------------------------------------------------------------------------

// Create Express router to define authentication-related routes
const router = express.Router();

// ---------------------------------------------------------------------------------------------
// USER REGISTRATION ENDPOINT - Create new user account
// ---------------------------------------------------------------------------------------------

// POST /signup - Register a new user account
// Public route: no authentication required
router.post('/signup', async(req, res) => {
    // Validate request body against signup schema
    // safeParseAsync safely validates without throwing errors
    const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body);

    // If validation fails, return error response with validation issues
    if(validationResult.error){
        return res.status(400).json({ error: validationResult.error.issues });  // Bad Request
    }

    // Extract validated user data from successful validation
    const { firstname, lastname, email, password } = validationResult.data;

    // -----------------------------------------------------------------------------------------
    // CHECK FOR EXISTING USER
    // -----------------------------------------------------------------------------------------

    // Check if user with this email already exists in database
    const existingUser = await getUserByEmail(email);
        
    // If user already exists, return error to prevent duplicate accounts
    if (existingUser) 
        return res
            .status(400)  // Bad Request
            .json({ error: `User with email ${email} already exist` });

    // -----------------------------------------------------------------------------------------
    // PASSWORD HASHING FOR SECURITY
    // -----------------------------------------------------------------------------------------

    // Hash the password with a randomly generated salt
    // This returns both the hashed password and the salt used
    const {salt, password: hashedPassword } = hashPasswordWithSalt(password)

    // -----------------------------------------------------------------------------------------
    // CREATE NEW USER IN DATABASE
    // -----------------------------------------------------------------------------------------
        
    // Insert new user record into database and return the created user ID
    const [user] = await db.insert(usersTable).values({
        email,           // User's email address
        firstname,       // User's first name
        lastname,        // User's last name (optional)
        salt,            // Salt used for password hashing
        password: hashedPassword,  // Securely hashed password
    }).returning({ id: usersTable.id });  // Return only the ID of created user

    // Return success response with newly created user ID
    return res.status(201).json({ data: { userId: user.id} })  // 201 Created status
});

// ---------------------------------------------------------------------------------------------
// USER LOGIN ENDPOINT - Authenticate existing user
// ---------------------------------------------------------------------------------------------

// POST /login - Authenticate user and return JWT token
// Public route: no authentication required
router.post('/login', async(req, res) => {
    // Validate request body against login schema
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(req.body)
    
    // If validation fails, return error response
    if(validationResult.error){
        return res.status(400).json({ error: validationResult.error });  // Bad Request
    }
    
    // Extract validated login credentials
    const { email, password } = validationResult.data;

    // -----------------------------------------------------------------------------------------
    // FIND USER BY EMAIL
    // -----------------------------------------------------------------------------------------

    // Find user in database by email address
    const user = await getUserByEmail(email)

    // If no user found with this email, return error
    if(!user){
        return res.status(404).json({ error: `User with email ${email} does not exist`});  // Not Found
    }

    // -----------------------------------------------------------------------------------------
    // PASSWORD VERIFICATION
    // -----------------------------------------------------------------------------------------

    // Hash the provided password using the same salt from user record
    // This allows comparing with the stored hashed password
    const { password: hashedPassword } = hashPasswordWithSalt(password, user.salt)

    // Compare the newly hashed password with the stored hashed password
    if(user.password !== hashedPassword) {
        return res.status(400).json({ error: 'invalid password'});  // Bad Request
    }

    // -----------------------------------------------------------------------------------------
    // TOKEN GENERATION FOR AUTHENTICATION
    // -----------------------------------------------------------------------------------------

    // Create JWT token containing user ID for authenticated sessions
    const token = await createUserToken({ id: user.id });

    // Return success response with authentication token
    return res.json({ token });
});

// ---------------------------------------------------------------------------------------------
// EXPORT ROUTER
// ---------------------------------------------------------------------------------------------

// Export the router to be used in the main Express application
export default router;
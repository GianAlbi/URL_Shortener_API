// Import Express framework to create router and handle HTTP requests
import express from 'express';

// Import validation schema for request body validation
import { shortenPostRequestBodySchema } from '../validation/request.validation.js';

// Import database connection instance
import { db } from '../db/index.js';

// Import URLs table definition for database operations
import { urlsTable } from '../models/index.js';

// Import nanoid for generating unique short codes
import { nanoid } from 'nanoid';

// Import authentication middleware to protect routes
import {ensureAuthenticated} from '../middleware/auth.middleware.js';

// Import Drizzle ORM query operators for database conditions
import { eq, and } from 'drizzle-orm';

// ---------------------------------------------------------------------------------------------
// ROUTER INITIALIZATION
// ---------------------------------------------------------------------------------------------

// Create Express router to define URL-related routes
const router = express.Router();

// ---------------------------------------------------------------------------------------------
// SHORTEN URL ENDPOINT - Create new short URL
// ---------------------------------------------------------------------------------------------

// POST /shorten - Create a new shortened URL
// Protected route: requires user authentication
router.post('/shorten', ensureAuthenticated, async function (req, res) {
    // Extract user ID from authenticated request (set by auth middleware)
    const userID = req.user.id;

    // Double-check authentication (redundant but safe)
    if (!userID)
        return  res
            .status(401)  // Unauthorized status code
            .json({ error: 'You must be logged in to access this resource'})

    // Validate request body against predefined schema
    // safeParseAsync safely validates without throwing errors
    const validationResult = await shortenPostRequestBodySchema.safeParseAsync(req.body);

    // If validation fails, return error response with validation details
    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error });  // Bad Request
    }

    // Extract validated data from successful validation
    const { url, code } = validationResult.data;

    // Use provided custom code or generate random 6-character code using nanoid
    const shortCode = code ?? nanoid(6)

    // Insert new URL record into database and return created record
    const [result] = await db.insert(urlsTable).values({
        shortCode,        // The short code for the URL
        targetURL: url,   // The original long URL
        userId: req.user.id,  // ID of user who created this short URL
    }).returning({ 
        id: urlsTable.id, 
        shortCode: urlsTable.shortCode, 
        targetURL: urlsTable.targetURL 
    });

    // Return success response with created URL data
    return res.status(201).json({ 
        id: result.id, 
        shortCode: result.shortCode, 
        targetURL: result.targetURL  // Fixed: should be result.targetURL, not shortCode.targetURL
    });
});

// ---------------------------------------------------------------------------------------------
// GET USER'S CODES ENDPOINT - List all user's short URLs
// ---------------------------------------------------------------------------------------------

// GET /codes - Retrieve all short URLs created by authenticated user
// Protected route: requires user authentication
router.get('/codes', ensureAuthenticated, async function(req, res) {
    // Query database for all URLs belonging to the authenticated user
    const codes = await db
        .select()  // Select all columns
        .from(urlsTable)
        .where(eq(urlsTable.userId, req.user.id));  // Filter by user ID

    // Return list of user's short URLs
    return res.json({ codes });
})

// ---------------------------------------------------------------------------------------------
// DELETE URL ENDPOINT - Remove a short URL
// ---------------------------------------------------------------------------------------------

// DELETE /:id - Delete a specific short URL by ID
// Protected route: requires user authentication and ownership
router.delete('/:id', ensureAuthenticated, async function (req, res) {
  // Extract URL ID from route parameters
  const id = req.params.id;
  
  // Delete URL from database with two conditions:
  // 1. URL ID must match the provided ID
  // 2. URL must belong to the authenticated user (security check)
  await db
    .delete(urlsTable)
    .where(and(eq(urlsTable.id, id), eq(urlsTable.userId, req.user.id)));

  // Return success response
  return res.status(200).json({ deleted: true });
});

// ---------------------------------------------------------------------------------------------
// REDIRECT ENDPOINT - Redirect short code to original URL
// ---------------------------------------------------------------------------------------------

// GET /:shortCode - Redirect short code to original target URL
// Public route: no authentication required (anyone can use short URLs)
router.get('/:shortCode', async function (req, res) {
  // Extract short code from route parameters
  const code = req.params.shortCode;
  
  // Query database for the target URL associated with this short code
  const [result] = await db
    .select({
      targetURL: urlsTable.targetURL,  // Only select the target URL column
    })
    .from(urlsTable)
    .where(eq(urlsTable.shortCode, code));  // Find by short code

  // If no URL found with this short code, return 404 error
  if (!result) {
    return res.status(404).json({ error: 'Invalid URL' });
  }

  // Redirect user to the original target URL
  return res.redirect(result.targetURL);
});

// ---------------------------------------------------------------------------------------------
// EXPORT ROUTER
// ---------------------------------------------------------------------------------------------

// Export the router to be used in the main Express application
export default router;
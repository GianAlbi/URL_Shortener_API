// Import the token validation utility function that verifies JWT tokens
// This function checks token signature and expiration
import { validateUserToken } from '../utils/token.js';

// ---------------------------------------------------------------------------------------------
// AUTHENTICATION MIDDLEWARE - Optional authentication
// This middleware checks for tokens but doesn't require them
// Used for routes where authentication is optional but beneficial
// ---------------------------------------------------------------------------------------------

/**
 * Authentication middleware that checks for Bearer token in Authorization header
 * If token is valid, attaches user payload to request object
 * If no token or invalid token, continues without user data (doesn't block request)
 * 
 * @param {import("express").Request} req - Express request object
 * @param {import("express").Response} res - Express response object  
 * @param {import("express").NextFunction} next - Express next function to continue middleware chain
 */
export function authenticationMiddleware(req, res, next) {
  // Extract Authorization header from incoming request
  // Header format: "Bearer <token>"
  const authHeader = req.headers['authorization'];

  // If no authorization header is present, continue without authentication
  // This makes authentication optional for this middleware
  if (!authHeader) return next();

  // Check if Authorization header follows Bearer token format
  // Bearer token format is required for JWT authentication
  if (!authHeader.startsWith('Bearer'))
    return res
      .status(400)  // Bad Request status code
      .json({ error: 'Authorization header must start with Bearer' });

  // Split the header to extract the token part
  // Format: "Bearer <token>" -> ['Bearer', '<token>']
  const [_, token] = authHeader.split(' ');

  // Validate the token using our token utility function
  // This verifies the token signature and checks expiration
  const payload = validateUserToken(token);

  // Attach the decoded token payload to the request object
  // This makes user data available to subsequent middleware and route handlers
  req.user = payload;
  
  // Continue to the next middleware in the chain
  next();
}

// ---------------------------------------------------------------------------------------------
// AUTHENTICATION ENFORCEMENT MIDDLEWARE - Required authentication  
// This middleware requires valid authentication to proceed
// Used for protected routes that require user to be logged in
// ---------------------------------------------------------------------------------------------

/**
 * Middleware that ensures user is authenticated before accessing protected resources
 * Must be used after authenticationMiddleware to check if req.user exists
 * Blocks requests from unauthenticated users with 401 Unauthorized
 * 
 * @param {import("express").Request} req - Express request object (should contain req.user)
 * @param {import("express").Response} res - Express response object
 * @param {import("express").NextFunction} next - Express next function to continue middleware chain
 */
export function ensureAuthenticated(req, res, next) {
  // Check if user data exists on request object and has an ID
  // req.user is set by the authenticationMiddleware when token is valid
  if (!req.user || !req.user.id) {
    return res
      .status(401)  // Unauthorized status code
      .json({ error: 'You must be logged in to access this resource' });
  }
  
  // User is authenticated, continue to the next middleware or route handler
  next();
}
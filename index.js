// ---------------------------------------------------------------------------------------------
// PACKAGE INSTALLATION COMMANDS - Dependencies needed for the project
// ---------------------------------------------------------------------------------------------

// npm init  // Initialize new Node.js project with package.json
// npm i @types/node @types/express -D  // Install TypeScript types as dev dependencies
// npm i express  // Install Express.js web framework
// npm add drizzle-orm pg dotenv  // Install Drizzle ORM, PostgreSQL driver, and environment variables
// npm i -D drizzle-kit tsx @types/pg  // Install Drizzle CLI, TypeScript runner, and PG types as dev dependencies
// npm i zod  // Install Zod for runtime validation and schema definition
// npm i jsonwebtoken  // Install JWT for token-based authentication
// npm i nanoid  // Install nanoid for generating unique short codes

// ---------------------------------------------------------------------------------------------
// IMPORT DEPENDENCIES AND MODULES
// ---------------------------------------------------------------------------------------------

// Import and immediately load environment variables from .env file
import 'dotenv/config';

// Import Express.js framework to create web server and handle HTTP requests
import express from 'express';

// Import authentication middleware to handle JWT token verification
import {authenticationMiddleware} from './middleware/auth.middleware.js';

// Import route handlers for user-related endpoints (authentication)
import userRouter from './routes/user.routes.js';

// Import route handlers for URL-related endpoints (shortening, redirection)
import urlRouter from './routes/url.routes.js';

// ---------------------------------------------------------------------------------------------
// EXPRESS APPLICATION SETUP
// ---------------------------------------------------------------------------------------------

// Create Express application instance
const app = express();

// Set server port from environment variables or default to 8000
const PORT = process.env.PORT ?? 8000;

// ---------------------------------------------------------------------------------------------
// MIDDLEWARE CONFIGURATION
// ---------------------------------------------------------------------------------------------

// Add JSON parsing middleware to handle JSON request bodies
app.use(express.json());

// Add authentication middleware to all routes (checks for JWT tokens)
app.use(authenticationMiddleware);

// ---------------------------------------------------------------------------------------------
// ROUTE DEFINITIONS
// ---------------------------------------------------------------------------------------------

// Health check route - verifies server is running
app.get('/', (req, res) => {
    return res.json({status: "Server is up and running..."});
});

// Mount user routes under /user base path
// Handles: POST /user/signup, POST /user/login
app.use('/user', userRouter);

// Mount URL routes at root path
// Handles: POST /shorten, GET /codes, DELETE /:id, GET /:shortCode
app.use(urlRouter);

// ---------------------------------------------------------------------------------------------
// SERVER STARTUP
// ---------------------------------------------------------------------------------------------

// Start the Express server and make it listen on the specified port
app.listen(PORT, () => console.log(` ✔ Server is running on PORT: ${PORT} => Link : http://localhost:8000`));
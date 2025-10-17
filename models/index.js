// ---------------------------------------------------------------------------------------------
// DATABASE TABLE EXPORTS
// Re-exporting table definitions from their respective model files
// This creates a centralized export point for all database tables
// ---------------------------------------------------------------------------------------------

// Export usersTable from user.model.js file
// usersTable contains the schema definition for the users database table
// This table typically stores user information like email, password, profile data
export { usersTable } from './user.model.js';

// Export urlsTable from url.model.js file  
// urlsTable contains the schema definition for the URLs database table
// This table typically stores shortened URLs, original URLs, and analytics data
export { urlsTable } from './url.model.js';
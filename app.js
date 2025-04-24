const express = require('express');
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Sample collection data for users
let users = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Alice Johnson", email: "alice@example.com" },
  { id: 4, name: "Bob Brown", email: "bob@example.com" },
  { id: 5, name: "Charlie White", email: "charlie@example.com" },
  { id: 6, name: "David Black", email: "david@example.com" }
];

// Root route

// GET users with filter (by name or email)

// GET all users

// GET a single user by ID

// POST a new user

// PUT update an existing user by ID

// DELETE a user by ID

// Catch-all route for invalid URLs

module.exports = app;  // Export the app for use in other files (e.g., for testing)

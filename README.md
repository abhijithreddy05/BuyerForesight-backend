# User Management REST API

A simple REST API for managing users built with Node.js and Express. Information is stored via an in-memory array.

## Features

- **In-Memory Storage**: Simple and requires no database setup.
- **Filtering**: Search by user name or email.
- **Sorting**: Sort returned users by name.
- **RESTful**: Proper GET, POST, PUT, DELETE methodology.

## Endpoints

1. `GET /users` - List all users. 
   - Optional query: `?search=john` (searches name or email)
   - Optional query: `?sort=name&order=asc` (or `desc`)
2. `GET /users/:id` - Get user by UUID.
3. `POST /users` - Create a new user. Body: `{ "name": "...", "email": "..." }`
4. `PUT /users/:id` - Update an existing user.
5. `DELETE /users/:id` - Delete a user.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```

The server will run on port 3000 by default.

## Testing Locally

Run standard API clients like Postman, curl, or use the automated test script included in the directory.

```bash
node test_endpoints.js
```

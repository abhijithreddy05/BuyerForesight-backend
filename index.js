const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory user storage
// User schema: { id: string, name: string, email: string, ... }
let users = [];

// ==========================================
// 1. GET /users
// List users with optional filters: ?search= & ?sort=name&order=asc
// ==========================================
app.get('/users', (req, res) => {
  const { search, sort, order } = req.query;
  let result = [...users];

  // Optional search by name or email
  if (search) {
    const searchLower = search.toLowerCase();
    result = result.filter(user => 
      (user.name && user.name.toLowerCase().includes(searchLower)) ||
      (user.email && user.email.toLowerCase().includes(searchLower))
    );
  }

  // Optional sort
  if (sort) {
    result.sort((a, b) => {
      const fieldA = typeof a[sort] === 'string' ? a[sort].toLowerCase() : a[sort];
      const fieldB = typeof b[sort] === 'string' ? b[sort].toLowerCase() : b[sort];
      
      if (fieldA < fieldB) return order === 'desc' ? 1 : -1;
      if (fieldA > fieldB) return order === 'desc' ? -1 : 1;
      return 0;
    });
  }

  res.json(result);
});

// ==========================================
// 2. GET /users/:id
// Get user details
// ==========================================
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(user);
});

// ==========================================
// 3. POST /users
// Create a new user
// ==========================================
app.post('/users', (req, res) => {
  const { name, email, ...otherData } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const newUser = {
    id: uuidv4(),
    name,
    email,
    ...otherData
  };
  
  users.push(newUser);
  res.status(201).json(newUser);
});

// ==========================================
// 4. PUT /users/:id
// Update an existing user
// ==========================================
app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  const updatedUser = {
    ...users[userIndex],
    ...req.body,
    id // Ensure ID cannot be changed
  };

  users[userIndex] = updatedUser;
  res.json(updatedUser);
});

// ==========================================
// 5. DELETE /users/:id
// Delete a user
// ==========================================
app.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  users.splice(userIndex, 1);
  res.status(204).send();
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

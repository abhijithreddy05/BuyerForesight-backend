const http = require('http');

const request = (options, postData) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, data: data ? JSON.parse(data) : null }));
    });
    
    req.on('error', reject);
    
    if (postData) {
      req.write(JSON.stringify(postData));
    }
    
    req.end();
  });
};

async function test() {
  try {
    console.log('--- Testing API Endpoints ---');
    
    // 1. Create a user (John)
    console.log('\nCreating user John...');
    const res1 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: '/users', method: 'POST', headers: { 'Content-Type': 'application/json' } }, { name: 'John Doe', email: 'john@example.com' });
    console.log('Status:', res1.statusCode, 'Body:', res1.data);
    const userId1 = res1.data.id;

    // 2. Create another user (Alice)
    console.log('\nCreating user Alice...');
    const res2 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: '/users', method: 'POST', headers: { 'Content-Type': 'application/json' } }, { name: 'Alice Smith', email: 'alice@example.com' });
    console.log('Status:', res2.statusCode, 'Body:', res2.data);
    const userId2 = res2.data.id;

    // 3. Get all users
    console.log('\nGetting all users...');
    const res3 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: '/users', method: 'GET' });
    console.log('Status:', res3.statusCode, 'Users count:', res3.data.length);

    // 4. Get users sorted by name ascending
    console.log('\nGetting users sorted by name (asc)...');
    const res4 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: '/users?sort=name&order=asc', method: 'GET' });
    console.log('Status:', res4.statusCode, 'Users order:', res4.data.map(u => u.name).join(', '));

    // 5. Search for "alice"
    console.log('\nSearching for "alice"...');
    const res5 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: '/users?search=alice', method: 'GET' });
    console.log('Status:', res5.statusCode, 'Users count:', res5.data.length, 'Found:', res5.data[0].name);

    // 6. Get user by ID (John)
    console.log('\nGetting user details by ID...', userId1);
    const res6 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: `/users/${userId1}`, method: 'GET' });
    console.log('Status:', res6.statusCode, 'Found:', res6.data.name);

    // 7. Update user (John's email)
    console.log('\nUpdating John\'s email...');
    const res7 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: `/users/${userId1}`, method: 'PUT', headers: { 'Content-Type': 'application/json' } }, { name: 'John Doe', email: 'john.new@example.com' });
    console.log('Status:', res7.statusCode, 'Updated email:', res7.data.email);

    // 8. Delete user (Alice)
    console.log('\nDeleting user Alice...', userId2);
    const res8 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: `/users/${userId2}`, method: 'DELETE' });
    console.log('Status:', res8.statusCode);

    // 9. Verify deletion and update
    console.log('\nGetting all users to verify deletion and update...');
    const res9 = await request({ hostname: 'buyerforesight-backend-5dk9.onrender.com', path: '/users', method: 'GET' });
    console.log('Status:', res9.statusCode, 'Users count (should be 1):', res9.data.length, 'Remaining user email:', res9.data[0].email);
    
    console.log('\n--- All tests completed successfully! ---');
  } catch(e) {
    console.error('Test failed', e);
  }
}

test();

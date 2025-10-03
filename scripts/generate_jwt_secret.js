const crypto = require('crypto');

const jwtSecret = crypto.randomBytes(64).toString('hex');

console.log('Generated JWT_SECRET:', jwtSecret);
console.log('Add this to your .env file: JWT_SECRET=' + jwtSecret);

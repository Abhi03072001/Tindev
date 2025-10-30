# Tindev Backend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## Testing the API

1. Test server connection:
```bash
curl http://localhost:3000/test
```

2. Test signup:
```bash
curl -X POST http://localhost:3000/signup \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com","password":"password123"}'
```

3. Test login:
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}' \
  -c cookies.txt
```

## Fixed Issues

1. **Field name mismatch**: Fixed `emailId` to `email` in frontend requests
2. **Cookie configuration**: Added proper cookie settings for cross-origin requests
3. **CORS configuration**: Enhanced CORS settings for credentials
4. **Schema syntax error**: Fixed extra closing brace in user model
5. **Authentication flow**: Added proper error handling for unauthorized requests

## Common Issues

- **Unauthorized Error**: This usually happens when the token is missing or invalid. The frontend will redirect to login page.
- **CORS Error**: Make sure both frontend (port 5173) and backend (port 3000) are running.
- **Database Connection**: Ensure MongoDB connection string is correct in `src/config/database.js`


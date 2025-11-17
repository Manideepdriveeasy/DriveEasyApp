# API Configuration

## Setup Instructions

1. **Update API Base URL**: 
   - Open `src/api/index.js`
   - Replace `https://your-api-endpoint.com/api` with your actual API endpoint

2. **API Endpoints Expected**:
   - `POST /auth/login` - User login
   - `POST /auth/register` - User registration  
   - `POST /auth/logout` - User logout
   - `GET /user/profile` - Get user profile
   - `PUT /user/profile` - Update user profile

3. **Expected Response Format**:
   ```json
   {
     "token": "jwt_token_here",
     "user": {
       "id": 1,
       "firstName": "John",
       "lastName": "Doe", 
       "email": "john@example.com"
     }
   }
   ```

4. **Authentication**:
   - The app automatically adds `Authorization: Bearer <token>` header to requests
   - Tokens are stored securely in AsyncStorage
   - Invalid tokens (401 responses) automatically clear stored data

## Testing Without Backend

For testing purposes, you can:
1. Comment out the actual API calls in `src/context/AuthContext.js`
2. Return mock success responses
3. This will allow you to test the UI flow without a backend

# Todo App

A full-stack todo application built with React (Frontend) and Node.js/Express (Backend) with MongoDB database.

## Features

- User authentication (Register/Login)
- Create, Read, Update, Delete todos
- Mark todos as completed
- Set due dates for todos
- Responsive design with Tailwind CSS
- JWT token authentication

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd BACKEND
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the BACKEND directory with the following content:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. Make sure MongoDB is running on your system or update the MONGODB_URI to point to your MongoDB instance.

5. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will start on http://localhost:3000

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd FRONTEND
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend will start on http://localhost:5173

## Testing the Backend

To verify that the backend is working correctly, you can run the test script:

```bash
node test-backend.js
```

This will test all the API endpoints and verify that authentication and CRUD operations are working properly.

## Usage

1. Open your browser and go to http://localhost:5173
2. Register a new account or login with existing credentials
3. Start creating and managing your todos!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Todos (requires authentication)
- `GET /api/todos` - Get all todos for the logged-in user
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Project Structure

```
TO_DO App/
├── BACKEND/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── validations/
│   │   └── server.js
│   ├── package.json
│   └── .env
├── FRONTEND/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Todos.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
└── test-backend.js
```

## Troubleshooting

### Common Issues and Solutions

1. **404 Error on /api/todos**
   - Make sure the backend server is running on port 3000
   - Check that MongoDB is running and accessible
   - Verify the .env file is configured correctly
   - Run `node test-backend.js` to test the API endpoints

2. **400 Bad Request - "title" is required**
   - This has been fixed in the validation schema
   - The update validation now allows partial updates
   - Make sure you're using the latest code

3. **"No todos found" message**
   - This is now handled gracefully - empty arrays are returned instead of 404 errors
   - The frontend will show "No todos yet" message when appropriate

4. **Authentication issues**
   - Check that the JWT_SECRET is set in the backend `.env` file
   - Verify the token is being stored correctly in localStorage
   - Check browser console for authentication errors

5. **Database connection issues**
   - Verify MongoDB is running: `mongod` or `brew services start mongodb-community`
   - Check the MONGODB_URI in the .env file
   - Try connecting to MongoDB manually to verify it's accessible

6. **CORS issues**
   - The backend is configured to allow requests from http://localhost:5173
   - If you're using a different port, update the CORS configuration in server.js

### Debug Steps

1. **Check backend logs**: Look for console output when making API calls
2. **Test API directly**: Use the test script or tools like Postman
3. **Check browser network tab**: Look for failed requests and their details
4. **Verify environment variables**: Make sure .env file exists and has correct values

## Recent Fixes

- Fixed API endpoint routing issues
- Updated validation schemas to allow partial updates
- Improved error handling for empty todo lists
- Added comprehensive debugging and logging
- Fixed authentication token handling
- Added loading states and better user feedback

## Technologies Used

- **Frontend**: React, Vite, Tailwind CSS, Axios, React Router
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- **Database**: MongoDB

## License

This project is open source and available under the MIT License. 
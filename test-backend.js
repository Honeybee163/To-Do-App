// Simple test script to verify backend is working
// Run this with: node test-backend.js

const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testBackend() {
  try {
    console.log('Testing backend connection...');
    
    // Test 1: Check if server is running
    const testResponse = await axios.get(`${BASE_URL}/test`);
    console.log('✅ Server is running:', testResponse.data);
    
    // Test 2: Test registration
    console.log('\nTesting registration...');
    const registerData = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    };
    
    try {
      const registerResponse = await axios.post(`${BASE_URL}/api/auth/register`, registerData);
      console.log('✅ Registration successful:', registerResponse.data);
    } catch (error) {
      if (error.response?.status === 500 && error.response?.data?.code === 11000) {
        console.log('ℹ️ User already exists, continuing with login...');
      } else {
        console.log('❌ Registration failed:', error.response?.data || error.message);
      }
    }
    
    // Test 3: Test login
    console.log('\nTesting login...');
    const loginData = {
      email: 'test@example.com',
      password: 'password123'
    };
    
    const loginResponse = await axios.post(`${BASE_URL}/api/auth/login`, loginData);
    console.log('✅ Login successful');
    
    const token = loginResponse.data.tokens[loginResponse.data.tokens.length - 1].token;
    console.log('Token received:', token.substring(0, 20) + '...');
    
    // Test 4: Test todos endpoint with authentication
    console.log('\nTesting todos endpoint...');
    const todosResponse = await axios.get(`${BASE_URL}/api/todos`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('✅ Todos endpoint working:', todosResponse.data);
    
    // Test 5: Test creating a todo
    console.log('\nTesting todo creation...');
    const todoData = {
      title: 'Test Todo',
      dueDate: new Date().toISOString(),
      completed: false
    };
    
    const createResponse = await axios.post(`${BASE_URL}/api/todos`, todoData, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('✅ Todo created:', createResponse.data);
    
    const todoId = createResponse.data._id;
    
    // Test 6: Test updating a todo
    console.log('\nTesting todo update...');
    const updateData = {
      completed: true
    };
    
    const updateResponse = await axios.put(`${BASE_URL}/api/todos/${todoId}`, updateData, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('✅ Todo updated:', updateResponse.data);
    
    // Test 7: Test deleting a todo
    console.log('\nTesting todo deletion...');
    const deleteResponse = await axios.delete(`${BASE_URL}/api/todos/${todoId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('✅ Todo deleted:', deleteResponse.data);
    
    console.log('\n🎉 All tests passed! Backend is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    console.log('\nMake sure:');
    console.log('1. Backend server is running (npm run dev in BACKEND directory)');
    console.log('2. MongoDB is running');
    console.log('3. .env file is configured correctly');
  }
}

testBackend(); 
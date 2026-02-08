/**
 * Test script to verify the login functionality and troubleshoot the "missing required data" error
 */

const { exec } = require('child_process');

console.log('🔍 Troubleshooting login error: "Login response missing required data: {}"');

// Step 1: Check if backend is running
console.log('\nStep 1: Checking if backend is running on http://localhost:8000...');

fetch('http://localhost:8000/health')
  .then(response => {
    if (response.ok) {
      console.log('✅ Backend is running and accessible!');

      // Step 2: Test login endpoint with dummy credentials
      console.log('\nStep 2: Testing login endpoint with dummy credentials...');

      return fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'password123'
        })
      });
    } else {
      console.log('❌ Backend is not responding. Please start the backend server.');
      return null;
    }
  })
  .then(async response => {
    if (response) {
      const data = await response.text();
      console.log(`Response status: ${response.status}`);
      console.log(`Response data: ${data}`);

      if (response.status === 401) {
        console.log('⚠️  Expected 401 Unauthorized for non-existent user');
      } else if (response.status === 200) {
        console.log('✅ Login endpoint responded with data');
      } else {
        console.log('❌ Unexpected response from login endpoint');
      }
    }
  })
  .catch(error => {
    console.log(`❌ Error connecting to backend: ${error.message}`);
    console.log('\n💡 Possible causes:');
    console.log('   - Backend server is not running');
    console.log('   - Port mismatch (frontend expects 8000 but backend runs on different port)');
    console.log('   - Network/CORS issues');
    console.log('\n🔧 Solutions:');
    console.log('   1. Start backend: cd backend && python -m uvicorn main:app --reload --port 8000');
    console.log('   2. Verify NEXT_PUBLIC_API_BASE_URL=http://localhost:8000 in .env files');
    console.log('   3. Check firewall/network settings');
  });

// Additional check: verify environment variables
console.log('\nStep 3: Verifying environment configuration...');
console.log(`Environment API URL: ${process.env.NEXT_PUBLIC_API_BASE_URL || 'Not set in process env'}`);

// Check if .env file has the correct URL
const fs = require('fs');
if (fs.existsSync('.env')) {
  const envContent = fs.readFileSync('.env', 'utf8');
  const apiUrlMatch = envContent.match(/NEXT_PUBLIC_API_BASE_URL=(.*)/);
  if (apiUrlMatch) {
    console.log(`Root .env API URL: ${apiUrlMatch[1]}`);
    if (apiUrlMatch[1] !== 'http://localhost:8000') {
      console.log('⚠️  Root .env does not match expected URL');
    } else {
      console.log('✅ Root .env has correct URL');
    }
  }
}

if (fs.existsSync('frontend/.env.local')) {
  const frontendEnvContent = fs.readFileSync('frontend/.env.local', 'utf8');
  const frontendApiUrlMatch = frontendEnvContent.match(/NEXT_PUBLIC_API_BASE_URL=(.*)/);
  if (frontendApiUrlMatch) {
    console.log(`Frontend .env.local API URL: ${frontendApiUrlMatch[1]}`);
    if (frontendApiUrlMatch[1] !== 'http://localhost:8000') {
      console.log('⚠️  Frontend .env.local does not match expected URL');
    } else {
      console.log('✅ Frontend .env.local has correct URL');
    }
  }
}
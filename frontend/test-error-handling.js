// Test script to verify API error handling
const { apiClient } = require('./src/lib/api-client');

async function testApiErrorHandling() {
  console.log('Testing API error handling...');

  try {
    // Test with incorrect credentials to trigger an error
    const result = await apiClient.login({
      email: 'nonexistent@example.com',
      password: 'wrongpassword'
    });

    console.log('ERROR: Expected an error but got a result:', result);
  } catch (error) {
    console.log('✓ Successfully caught error:', error.message);

    // Check if the error message is properly formatted
    if (error.message && error.message.length > 0) {
      console.log('✓ Error message is properly formatted');
    } else {
      console.log('✗ Error message is empty');
    }
  }

  console.log('\nTesting completed. The API error handling should now properly parse backend error responses.');
}

testApiErrorHandling().catch(console.error);
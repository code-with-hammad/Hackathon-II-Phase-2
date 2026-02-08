// Test script to simulate the signup flow
const testSignupFlow = async () => {
  console.log('Testing signup flow...');

  // Test the API endpoint directly
  try {
    console.log('Testing signup endpoint...');

    const response = await fetch('http://localhost:8000/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'testflow@example.com',
        password: 'TestPass123!',
        name: 'Test Flow User'
      })
    });

    console.log('Response status:', response.status);
    const data = await response.json();
    console.log('Response data:', data);

    if (response.ok) {
      console.log('✓ Signup endpoint is working correctly');

      // Simulate saving to localStorage (client-side)
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('auth_user', JSON.stringify({
          id: data.user_id,
          email: data.email,
          name: data.name
        }));
      }

      console.log('✓ Authentication data would be saved to localStorage');
      console.log('✓ Redirect to /dashboard would occur after successful signup');
    } else {
      console.log('✗ Signup failed:', data);
    }
  } catch (error) {
    console.error('✗ Error testing signup:', error);
  }
};

// Run the test
testSignupFlow().catch(console.error);
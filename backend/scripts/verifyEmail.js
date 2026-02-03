import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/users';

async function verifyEmail(email) {
  try {
    console.log(`\n🔍 Verifying email: ${email}\n`);

    const response = await axios.post(`${API_URL}/verify-dev`, { email });

    console.log('✅ Email Verification Response:');
    console.log(JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

// Verify the email
verifyEmail('praveenkumarbiradar50@gmail.com');

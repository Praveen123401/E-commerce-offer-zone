import axios from 'axios';
import readline from 'readline';

const API_URL = 'http://localhost:3000/api/v1/users';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function prompt(question) {
  return new Promise(resolve => {
    rl.question(question, resolve);
  });
}

async function testForgotPassword() {
  try {
    const email = await prompt('\n📧 Enter your email: ');

    console.log('\n⏳ Requesting OTP...\n');

    const response = await axios.post(`${API_URL}/forgot-password`, { email });

    console.log('✅ Response from server:');
    console.log(JSON.stringify(response.data, null, 2));
    
    if (response.data.success) {
      console.log('\n🔐 OTP has been generated and saved in the database.');
      console.log('📧 Check your email for the OTP (or check server logs for debug info)\n');
      
      // Prompt to reset password
      const resetPassword = await prompt('Reset password now? (yes/no): ');
      if (resetPassword.toLowerCase() === 'yes') {
        const otp = await prompt('Enter OTP: ');
        const newPassword = await prompt('Enter new password: ');
        
        const resetResponse = await axios.post(`${API_URL}/reset-password`, {
          email,
          otp,
          newPassword
        });
        
        console.log('\n✅ Password reset response:');
        console.log(JSON.stringify(resetResponse.data, null, 2));
      }
    }
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  } finally {
    rl.close();
  }
}

testForgotPassword();

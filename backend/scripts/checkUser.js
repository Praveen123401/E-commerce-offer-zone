import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  profilePic: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["user", "admin"], default: "user" },
  token: String,
  isVerified: Boolean,
  isLoggedIn: Boolean,
  otp: String,
  otpExpiry: Date,
  address: String,
  city: String,
  zipCode: String,
  phoneNo: String,
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

async function checkUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    const email = 'praveenkumarbiradar50@gmail.com';
    const testPassword = '996633';

    const user = await User.findOne({ email });

    if (!user) {
      console.log('❌ User not found');
      return;
    }

    console.log('✅ User found:');
    console.log(`   Email: ${user.email}`);
    console.log(`   FirstName: ${user.firstName}`);
    console.log(`   LastName: ${user.lastName}`);
    console.log(`   isVerified: ${user.isVerified}`);
    console.log(`   Password Hash: ${user.password.substring(0, 30)}...`);
    
    // Test password comparison
    console.log(`\n🔐 Testing password "${testPassword}"...`);
    const isMatch = await bcrypt.compare(testPassword, user.password);
    console.log(`   Password Match: ${isMatch ? '✅ YES' : '❌ NO'}`);

    if (!isMatch) {
      console.log('\n⚠️  Password mismatch! The saved hash doesn\'t match the test password.');
      console.log('   Trying to hash and compare again...');
      
      // Hash the test password and compare
      const freshHash = await bcrypt.hash(testPassword, 10);
      console.log(`   Fresh hash: ${freshHash}`);
      const freshMatch = await bcrypt.compare(testPassword, freshHash);
      console.log(`   Fresh comparison: ${freshMatch ? '✅ YES' : '❌ NO'}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkUser();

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

async function updatePassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    const email = 'praveenkumarbiradar50@gmail.com';
    const newPassword = '996633';

    // Hash the password properly
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    console.log(`🔐 Hashed password: ${hashedPassword}\n`);

    // Update user
    const result = await User.findOneAndUpdate(
      { email },
      { password: hashedPassword },
      { new: true }
    );

    if (!result) {
      console.log('❌ User not found');
      process.exit(1);
    }

    console.log('✅ Password updated successfully!');
    console.log(`   Email: ${result.email}`);
    console.log(`   New hash: ${result.password}\n`);

    // Verify the new password
    const isMatch = await bcrypt.compare(newPassword, result.password);
    console.log(`🔐 Verification: Password "${newPassword}" matches? ${isMatch ? '✅ YES' : '❌ NO'}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

updatePassword();

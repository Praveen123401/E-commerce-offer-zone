// import express from 'express'; 
// import { register } from '../controllers/userconttroller'; 

// const router = express.Router(); 
// router.post('/register', register);  

// export default router;

import express from "express";
import { register, login, verify, forgotPassword, resetPassword } from "../controllers/userController.js";
import { isAuthenticated } from "../middleware/isAuthonicated.js";
import User from "../model/userModel.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/verify", verify);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// DEV ONLY: Create test user with any email (verified)
router.post("/create-test-user", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required" });
    }

    // Delete if exists
    await User.deleteOne({ email });

    // Create verified user (password will be hashed by model hook)
    const user = await User.create({
      firstName: "Test",
      lastName: "User",
      email,
      password,
      isVerified: true
    });

    res.json({ 
      success: true, 
      message: "Test user created (verified)",
      email,
      password: password
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DEV ONLY: Auto-verify email for testing
router.post("/verify-dev", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: "Email required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.isVerified = true;
    await user.save();

    res.json({ success: true, message: "Email verified (DEV MODE)" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/logout', isAuthenticated, async (req, res) => {
	try {
		const user = req.user;
		if (!user) return res.status(401).json({ success: false, message: 'Not authenticated' });
		user.isLoggedIn = false;
		user.token = null;
		await user.save();
		return res.status(200).json({ success: true, message: 'Logged out successfully' });
	} catch (error) {
		return res.status(500).json({ success: false, message: error.message });
	}
});

export default router;

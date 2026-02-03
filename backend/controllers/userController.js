// // // import User from "../model/userModel.js";
// // // import bcrypt from "bcryptjs";
// // // import Jwt from "jsonwebtoken";
// // // import { varifyEmail } from "../emailVarify/emailveerify.js";

// // // export const register = async (req, res) => { 
// // //   console.log("function called")
// // //   try {
// // //     const { firstName, lastName, email, password } = req.body;
// // //       console.log(req.body)
// // //     if (!firstName || !lastName || !email || !password) {
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: "All fields are required",
// // //       });
// // //     } 
// // //     console.log("all data are there")

// // //     const user = await User.findOne({ email }); 
// // //     console.log("2")
// // //     if (user) {  
// // //       console.log("1")  
    
      
// // //       return res.status(400).json({ 
       
// // //         success: false,
// // //         message: "User already exists", 

// // //       });
// // //     } 
   
// // //     const  hashedPassword = await bcrypt.hash(password, 10);
// // //     const newUser = await User.create({
// // //       firstName,
// // //       lastName,
// // //       email,
// // //       password: hashedPassword,
// // //     });
// // //     const token = Jwt.sign(
// // //       { userId: newUser._id },
// // //       process.env.JWT_SECRET, { expiresIn: "1d" }
// // //     ); 
// // //     varifyEmail(token,email); 
// // //     newUser.token = token;
// // //     await newUser.save(); 
// // //     console.log(newUser)
// // //     console.log("data saved")


// // //     return res.status(201).json({
// // //       success: true,
// // //       message: "User registered successfully",
// // //       user: newUser,
// // //     });

// // //   } catch (error) {
// // //      res.status(500).json({
// // //       success: false,
// // //       message: error.message,
// // //     });
// // //   }
// // // };

// // // export const varify = async (req, res) => {
// // //   try {
// // //     const authHeader = req.headers.authorization;
// // //     if (!authHeader || !authHeader.startsWith("Bearer ")) {
// // //       return res.status(401).json({ message: "Authorization token missing or invalid" });
// // //     }
// // //     const token = authHeader.split(" ")[1];
// // //     let decoded;
// // //     try {
// // //       decoded = Jwt.verify(token, process.env.JWT_SECRET);
// // //     } catch (error) {
// // //       if (error.name === "TokenExpiredError") {
// // //         return res.status(401).json({ success: false, message: "The registration Token has expired" });
// // //       }
// // //       return res.status(400).json({ success: false, message: "Token validation failed" });
// // //     }

// // //     const user = await User.findById(decoded.userId);
// // //     if (!user) return res.status(404).json({ success: false, message: "User not found" });

// // //     user.token = null;
// // //     user.isVerified = true;
// // //     await user.save();

// // //     return res.status(200).json({ success: true, message: "Email verified successfully" });
// // //   } catch (error) {
// // //     return res.status(500).json({ success: false, message: error.message });
// // //   }
// // // }; 

// // // export const revarify = async (req, res) => { 
// // //   try {
// // //     const { email } = req.body;
// // //     const user = await User.findOne({ email }); 
// // //     if (!user) {
// // //       return res.status(404).json({ success: false, message: "User not found" }); 

// // //     } 
// // //     const token = Jwt.sign({id : user._id}, process.env.SECRET_KEY, { expiresIn: "10m" });  
// // //     varifyEmail(token,email);
// // //     user.token = token;
// // //     await user.save();

// // //     return res.status(200).json({ success: true, message: "Verification email sent" });
// // //   } catch (error) {
// // //     return res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };

// // // export const login = async (req, res) => {
// // //   try {
// // //     const { email, password } = req.body;
// // //     if (!email || !password) {
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: "Email and password are required",
// // //       }); 
// // //     }
// // //     const existingUser = await User.findOne({
// // //       email,
// // //     }) 
// // //     if (!existingUser) {
// // //       return res.status(404).json({
// // //         success: false,
// // //         message: "User not exists",
// // //       });  
// // //     }
// // //     const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
// // //     if (!isPasswordCorrect) {
// // //       return res.status(400).json({
// // //         success: false, 
// // //         message: "Invalid credentials",   
// // //       }); 
// // //     }
// // //     if (!existingUser.isVerified) {
// // //       return res.status(401).json({ 
// // //         success: false,
// // //         message: "Email not verified. Please verify your email before logging in.",
// // //       });
// // //     }

// // //     const accessToken = Jwt.sign(
// // //       { userId: existingUser._id },
// // //       process.env.JWT_SECRET || process.env.secretkey || 'defaultsecret',
// // //       { expiresIn: '1d' }
// // //     );

// // //     existingUser.isLoggedIn = true;
// // //     existingUser.token = accessToken;
// // //     await existingUser.save();

// // //     return res.status(200).json({
// // //       success: true,
// // //       message: 'Login successful',
// // //       accessToken,
// // //       user: existingUser,
// // //     });
// // //   } catch (error) {
// // //     res.status(500).json({
// // //       success: false,
// // //       message: error.message,
// // //     });
// // //   }
// // // };
// // import User from "../models/userModel.js";
// // import bcrypt from "bcrypt";
// // import Jwt from "jsonwebtoken";
// // import sendEmail from "../utils/sendEmail.js";

// // /* =========================
// //    REGISTER (SEND VERIFY TOKEN)
// // ========================= */
// // export const register = async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       return res.status(400).json({ success: false, message: "User already exists" });
// //     }

// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     const user = await User.create({
// //       email,
// //       password: hashedPassword,
// //       isVerified: false
// //     });

// //     // 🔐 create verification token
// //     const token = Jwt.sign(
// //       { userId: user._id },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "10m" }
// //     );

// //     // 📧 send email
// //     const verifyLink = `http://localhost:3000/api/v1/users/verify`;
// //     await sendEmail(
// //       email,
// //       "Verify Your Email",
// //       `Use this token to verify your email:\n\n${token}`
// //     );

// //     res.status(201).json({
// //       success: true,
// //       message: "Verification email sent",
// //     });

// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // /* =========================
// //    VERIFY EMAIL (LIKE YOUR CODE)
// // ========================= */
// // export const verify = async (req, res) => {
// //   try {
// //     const authHeader = req.headers.authorization;
// //     if (!authHeader || !authHeader.startsWith("Bearer ")) {
// //       return res.status(401).json({ message: "Authorization token missing or invalid" });
// //     }

// //     const token = authHeader.split(" ")[1];
// //     let decoded;

// //     try {
// //       decoded = Jwt.verify(token, process.env.JWT_SECRET);
// //     } catch (error) {
// //       if (error.name === "TokenExpiredError") {
// //         return res.status(401).json({ success: false, message: "Verification token expired" });
// //       }
// //       return res.status(400).json({ success: false, message: "Token validation failed" });
// //     }

// //     const user = await User.findById(decoded.userId);
// //     if (!user) {
// //       return res.status(404).json({ success: false, message: "User not found" });
// //     }

// //     user.isVerified = true;
// //     await user.save();

// //     res.status(200).json({
// //       success: true,
// //       message: "Email verified successfully"
// //     });

// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // /* =========================
// //    RE-VERIFY (RESEND TOKEN)
// // ========================= */
// // export const reVerify = async (req, res) => {
// //   try {
// //     const { email } = req.body;

// //     const user = await User.findOne({ email });
// //     if (!user) {
// //       return res.status(404).json({ success: false, message: "User not found" });
// //     }

// //     if (user.isVerified) {
// //       return res.status(400).json({ success: false, message: "Email already verified" });
// //     }

// //     const token = Jwt.sign(
// //       { userId: user._id },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "10m" }
// //     );

// //     await sendEmail(
// //       email,
// //       "Re-Verify Your Email",
// //       `Use this token to verify your email:\n\n${token}`
// //     );

// //     res.json({
// //       success: true,
// //       message: "Verification email sent again"
// //     });

// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // /* =========================
// //    LOGIN (TOKEN)
// // ========================= */
// // export const login = async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     const user = await User.findOne({ email });
// //     if (!user) {
// //       return res.status(404).json({ success: false, message: "User not found" });
// //     }

// //     if (!user.isVerified) {
// //       return res.status(401).json({ success: false, message: "Email not verified" });
// //     }

// //     const isMatch = await bcrypt.compare(password, user.password);
// //     if (!isMatch) {
// //       return res.status(401).json({ success: false, message: "Invalid credentials" });
// //     }

// //     const token = Jwt.sign(
// //       { userId: user._id },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "1d" }
// //     );

// //     res.json({
// //       success: true,
// //       message: "Login successful",
// //       token
// //     });

// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // /* =========================
// //    LOGOUT
// // ========================= */
// // export const logout = async (req, res) => {
// //   res.json({
// //     success: true,
// //     message: "Logout successful"
// //   });
// // };

// import User from "../models/userModel.js";
// import bcrypt from "bcrypt";
// import Jwt from "jsonwebtoken";
// import sendEmail from "../utils/sendEmail.js";

// /* =========================
//    REGISTER (SEND VERIFY TOKEN)
// ========================= */
// export const register = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ success: false, message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await User.create({
//       email,
//       password: hashedPassword,
//       isVerified: false
//     });

//     const token = Jwt.sign(
//       { userId: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "10m" }
//     );

//     await sendEmail(
//       email,
//       "Verify Your Email",
//       `Use this token to verify your email:\n\n${token}`
//     );

//     res.status(201).json({
//       success: true,
//       message: "Verification email sent"
//     });

//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    VERIFY EMAIL (JWT)
// ========================= */
// export const verify = async (req, res) => {
//   try {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({ message: "Authorization token missing or invalid" });
//     }

//     const token = authHeader.split(" ")[1];
//     let decoded;

//     try {
//       decoded = Jwt.verify(token, process.env.JWT_SECRET);
//     } catch (error) {
//       if (error.name === "TokenExpiredError") {
//         return res.status(401).json({ success: false, message: "Verification token expired" });
//       }
//       return res.status(400).json({ success: false, message: "Token validation failed" });
//     }

//     const user = await User.findById(decoded.userId);
//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     user.isVerified = true;
//     await user.save();

//     res.json({
//       success: true,
//       message: "Email verified successfully"
//     });

//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    RE-VERIFY (RESEND TOKEN)
// ========================= */
// export const reVerify = async (req, res) => {
//   try {
//     const { email } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     if (user.isVerified) {
//       return res.status(400).json({ success: false, message: "Email already verified" });
//     }

//     const token = Jwt.sign(
//       { userId: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "10m" }
//     );

//     await sendEmail(
//       email,
//       "Re-Verify Your Email",
//       `Use this token to verify your email:\n\n${token}`
//     );

//     res.json({
//       success: true,
//       message: "Verification email sent again"
//     });

//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    LOGIN
// ========================= */
// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     if (!user.isVerified) {
//       return res.status(401).json({ success: false, message: "Email not verified" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, message: "Invalid credentials" });
//     }

//     const token = Jwt.sign(
//       { userId: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({
//       success: true,
//       message: "Login successful",
//       token
//     });

//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    LOGOUT
// ========================= */
// export const logout = async (req, res) => {
//   res.json({
//     success: true,
//     message: "Logout successful"
//   });
// };

// /* =========================
//    FORGOT PASSWORD (OTP)
// ========================= */
// export const forgotPassword = async (req, res) => {
//   try {
//     const { email } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ success: false, message: "User not found" });
//     }

//     const otp = Math.floor(100000 + Math.random() * 900000).toString();
//     const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min

//     user.otp = otp;
//     user.otpExpiry = otpExpiry;
//     await user.save();

//     await sendEmail(
//       email,
//       "Password Reset OTP",
//       `Your OTP is ${otp}. Valid for 10 minutes`
//     );

//     res.json({
//       success: true,
//       message: "OTP sent to email"
//     });

//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    RESET PASSWORD (OTP)
// ========================= */
// export const resetPassword = async (req, res) => {
//   try {
//     const { email, otp, newPassword } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ success: false, message: "User not found" });
//     }

//     if (!user.otp || user.otp !== otp) {
//       return res.status(400).json({ success: false, message: "Invalid OTP" });
//     }

//     if (user.otpExpiry < Date.now()) {
//       return res.status(400).json({ success: false, message: "OTP expired" });
//     }

//     user.password = await bcrypt.hash(newPassword, 10);
//     user.otp = null;
//     user.otpExpiry = null;

//     await user.save();

//     res.json({
//       success: true,
//       message: "Password reset successful"
//     });

//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
import User from "../model/userModel.js";
import bcrypt from "bcryptjs";
import Jwt from "jsonwebtoken";
import sendEmail from "../utils/sendEmail.js";

// JWT Secret with fallback
const JWT_SECRET = process.env.JWT_SECRET || process.env.secretkey || 'asdfghjkl@12345';

/* =========================
   REGISTER (SEND VERIFY TOKEN)
========================= */
export const register = async (req, res) => {
  try {
    console.log("Register request body:", req.body);
    
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: "First name, last name, email and password are required" 
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      isVerified: false
    });

    const token = Jwt.sign(
      { userId: user._id },
      JWT_SECRET,
      { expiresIn: "10m" }
    );

    await sendEmail(
      email,
      "Verify Your Email",
      `Use this token to verify your email:\n\n${token}`
    );

    res.status(201).json({
      success: true,
      message: "Verification email sent"
    });

  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   VERIFY EMAIL (JWT)
========================= */
export const verify = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authorization token missing or invalid" });
    }

    const token = authHeader.split(" ")[1];
    let decoded;

    try {
      decoded = Jwt.verify(token, JWT_SECRET);
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({ success: false, message: "Verification token expired" });
      }
      return res.status(400).json({ success: false, message: "Token validation failed" });
    }

    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.isVerified = true;
    await user.save();

    res.json({
      success: true,
      message: "Email verified successfully"
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   RE-VERIFY (RESEND TOKEN)
========================= */
export const reVerify = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ success: false, message: "Email already verified" });
    }

    const token = Jwt.sign(
      { userId: user._id },
      JWT_SECRET,
      { expiresIn: "10m" }
    );

    await sendEmail(
      email,
      "Re-Verify Your Email",
      `Use this token to verify your email:\n\n${token}`
    );

    res.json({
      success: true,
      message: "Verification email sent again"
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   LOGIN
========================= */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (!user.isVerified) {
      return res.status(401).json({ success: false, message: "Email not verified" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = Jwt.sign(
      { userId: user._id },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Login successful",
      token
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   LOGOUT
========================= */
export const logout = async (req, res) => {
  res.json({
    success: true,
    message: "Logout successful"
  });
};


/* =========================
   FORGOT PASSWORD (OTP)
========================= */
export const forgotPassword = async (req, res) => {
  try {
    console.log("forgotPassword called with:", req.body);
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "User not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    user.otp = otp;
    user.otpExpiry = otpExpiry;
    await user.save();

    console.log("OTP generated:", otp, "for email:", email);
    
    try {
      console.log("Attempting to send email...");
      await sendEmail(
        email,
        "Password Reset OTP",
        `Your OTP is ${otp}. Valid for 10 minutes`
      );
      console.log("Email sent successfully");
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
      // Don't fail the request if email fails - OTP is still saved
      return res.json({
        success: true,
        message: "OTP generated (email delivery may be delayed)",
        debug: emailError.message
      });
    }

    res.json({
      success: true,
      message: "OTP sent to your email",
      ...(process.env.NODE_ENV !== "production" ? { otp } : {})
    });

  } catch (error) {
    console.error("forgotPassword error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   RESET PASSWORD (OTP)
========================= */
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "User not found" });
    }

    if (!user.otp || user.otp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    if (user.otpExpiry < Date.now()) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    res.json({
      success: true,
      message: "Password reset successful"
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

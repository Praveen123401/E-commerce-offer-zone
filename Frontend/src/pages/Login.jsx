// import React, { useState } from "react";

// import { Link, useNavigate } from "react-router-dom";

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// // } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { id, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [id]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Login submitted:", formData);
//     alert("Login successful!");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <Card className="w-full max-w-sm">
//         <CardHeader>
//           <div className="flex justify-between items-center">
//             <div>
//               <CardTitle>Login to your account</CardTitle>
//               <CardDescription>
//                 Enter your email below to login to your account
//               </CardDescription>
//             </div>
//             <Link to="/signup" className="text-sm text-blue-600 hover:underline">
//               Sign Up
//             </Link>
//           </div>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 type="email"
//                 id="email"
//                 placeholder="m@example.com"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <div className="flex justify-between items-center">
//                 <Label htmlFor="password">Password</Label>
//                 <Link to="#" className="text-sm text-blue-600 hover:underline">
//                   Forgot password?
//                 </Link>
//               </div>
//               <Input
//                 type="password"
//                 id="password"
//                 placeholder="Enter your password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
//             >
//               Login
//             </button>
//           </form>
//         </CardContent>
//         <CardFooter>
//           <button className="w-full bg-white border border-gray-300 py-2 rounded hover:bg-gray-50">
//             Login with Google
//           </button>
//         </CardFooter>
//       </Card>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const { loginUser } = await import('../lib/api');
      const res = await loginUser({ email, password });
      // backend returns token in res.token or res.accessToken depending on controller
      // store token if present
      if (res.token || res.accessToken) {
        localStorage.setItem('token', res.token || res.accessToken);
      }
      navigate('/home');
    } catch (err) {
      setError(err.message || JSON.stringify(err));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="w-95 bg-white p-6 rounded-xl shadow"
      >
        <h2 className="text-xl font-semibold mb-1">
          Login to your account
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          Enter your email below to login
        </p>

        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}

        {/* Email */}
        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          placeholder="m@example.com"
          className="w-full border rounded px-3 py-2 mb-3"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password */}
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium">Password</label>
          <span
            className="text-blue-600 text-sm cursor-pointer hover:underline"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot password?
          </span>
        </div>

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full border rounded px-3 py-2 mb-4"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Login button */}
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          Login
        </button>

        {/* Signup link */}
        <p className="text-center text-sm mt-4">
          Don’t have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
}

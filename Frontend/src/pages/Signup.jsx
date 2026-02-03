// // // // import React, { useState } from "react";
// // // // import {
// // // //   Card,
// // // //   CardContent,
// // // //   CardDescription,
// // // //   CardFooter,
// // // //   CardHeader,
// // // //   CardTitle,
// // // // } from "@/components/ui/card";
// // // // import { Input } from "@/components/ui/input";
// // // // import { Label } from "@/components/ui/label"; 


// // // // export default function Signup() {
// // // //   const [formData, setFormData] = useState({
// // // //     email: "",
// // // //     password: "",
// // // //     confirmPassword: "",
// // // //   });  

// // // //   const handleChange = (e) => {
// // // //     const { id, value } = e.target;
// // // //     setFormData((prev) => ({
// // // //       ...prev,
// // // //       [id]: value,
// // // //     }));
// // // //   };

// // // //   const handleSubmit = (e) => {
// // // //     e.preventDefault();
// // // //     if (formData.password !== formData.confirmPassword) {
// // // //       alert("Passwords do not match!");
// // // //       return;
// // // //     }
// // // //     console.log("Form submitted:", formData);
// // // //     alert("Signup successful!");
// // // //   };

// // // //   return (
// // // //     <div className="flex justify-center items-center min-h-screen bg-gray-100">
// // // //       <Card className="w-full max-w-sm">
// // // //         <CardHeader>
// // // //           <CardTitle>Create your account</CardTitle>
// // // //           <CardDescription>
// // // //             Enter your details below to create your account
// // // //           </CardDescription>
// // // //         </CardHeader>

// // // //         <CardContent> 
      
// // // //           {/* 🔹 corrected: added onSubmit */}
// // // //           <form onSubmit={handleSubmit}>
// // // //             <div className="flex flex-col gap-3">
// // // //               <div className="grid grid-cols-2 gap-4">
// // // //                 {/* 🔹 corrected: grid-gap-2 → gap-2 */}
// // // //                 <div className="grid gap-2">
// // // //                   {/* 🔹 corrected: typo emaile → email */}
// // // //                   <Label htmlFor="email">Email</Label>
// // // //                 </div>

// // // //                 <Input
// // // //                   type="email"
// // // //                   id="email"
// // // //                   placeholder="Enter your email"
// // // //                   value={formData.email}
// // // //                   onChange={handleChange}
// // // //                   required
// // // //                 />
// // // //               </div>

// // // //               <div className="space-y-2">
// // // //                 <Label htmlFor="password">Password</Label>
// // // //                 <Input
// // // //                   type="password"
// // // //                   id="password"
// // // //                   placeholder="Enter your password"
// // // //                   value={formData.password}
// // // //                   onChange={handleChange}
// // // //                   required
// // // //                 />
// // // //               </div>

// // // //               <div className="space-y-2">
// // // //                 <Label htmlFor="confirmPassword">Confirm Password</Label>
// // // //                 <Input
// // // //                   type="password"
// // // //                   id="confirmPassword"
// // // //                   placeholder="Confirm your password"
// // // //                   value={formData.confirmPassword}
// // // //                   onChange={handleChange}
// // // //                   required
// // // //                 />
// // // //               </div>

// // // //               <button
// // // //                 type="submit"
// // // //                 className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
// // // //               >
// // // //                 Sign Up
// // // //               </button>
// // // //             </div>
// // // //           </form>
// // // //         </CardContent>

// // // //         <CardFooter>
// // // //           <button className="w-full bg-white border border-gray-300 py-2 rounded hover:bg-gray-50">
// // // //             Sign Up with Google
// // // //           </button>
// // // //         </CardFooter>
// // // //       </Card>
// // // //     </div> 
  
// // // //   );
// // // import React, { useState } from "react";
// // // import {
// // //   Card,
// // //   CardContent,
// // //   CardDescription,
// // //   CardFooter,
// // //   CardHeader,
// // //   CardTitle,
// // // } from "@/components/ui/card";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";

// // // export default function Signup() {
// // //   const [formData, setFormData] = useState({
// // //     email: "",
// // //     password: "",
// // //     confirmPassword: "",
// // //   });

// // //   const handleChange = (e) => {
// // //     const { id, value } = e.target;
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       [id]: value,
// // //     }));
// // //   };

// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();
// // //     if (formData.password !== formData.confirmPassword) {
// // //       alert("Passwords do not match!");
// // //       return;
// // //     }
// // //     console.log("Form submitted:", formData);
// // //     alert("Signup successful!");
// // //   };

// // //   return (
// // //     <div className="flex justify-center items-center min-h-screen bg-gray-100">
// // //       <Card className="w-full max-w-sm">
// // //         <CardHeader>
// // //           <CardTitle>Create your account</CardTitle>
// // //           <CardDescription>
// // //             Enter your details below to create your account
// // //           </CardDescription>
// // //         </CardHeader>

// // //         <CardContent>
// // //           <form onSubmit={handleSubmit}>
// // //             <div className="flex flex-col gap-3">
// // //               <div className="grid grid-cols-1 gap-2"> 
// // //                 <div className="grid gap-2"> 
// // //                    <Label htmlFor="FirstName">First Name</Label> 
// // //                    <input id="FirstName" name=",firstName" type="text" placeholder="praveen" required/>
// // //                    </div> 
// // //                    <div className="grid gap-2"> 
// // //                    <Label htmlFor="LastName">Last Name</Label> 
// // //                    <input id="LastName" name="lastName" type="text" placeholder="kumar" required/>
// // //                    </div> 
// // //                    <div  className=" grid-gap -2">

// // //                    </div>
// // //                 <Label htmlFor="email">Email</Label>
// // //                 <Input
// // //                   type="email"
// // //                   id="email"
// // //                   placeholder="Enter your email"
// // //                   value={formData.email}
// // //                   onChange={handleChange}
// // //                   required
// // //                 />
// // //               </div>

// // //               <div className="space-y-2">
// // //                 <Label htmlFor="password">Password</Label>
// // //                 <Input
// // //                   type="password"
// // //                   id="password"
// // //                   placeholder="Enter your password"
// // //                   value={formData.password}
// // //                   onChange={handleChange}
// // //                   required
// // //                 />
// // //               </div>

// // //               <div className="space-y-2">
// // //                 <Label htmlFor="confirmPassword">Confirm Password</Label>
// // //                 <Input
// // //                   type="password"
// // //                   id="confirmPassword"
// // //                   placeholder="Confirm your password"
// // //                   value={formData.confirmPassword}
// // //                   onChange={handleChange}
// // //                   required
// // //                 />
// // //               </div>

// // //               <button
// // //                 type="submit"
// // //                 className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
// // //               >
// // //                 Sign Up
// // //               </button>
// // //             </div>
// // //           </form>
// // //         </CardContent>

// // //         <CardFooter>
// // //           <button className="w-full bg-white border border-gray-300 py-2 rounded hover:bg-gray-50">
// // //             Sign Up with Google
// // //           </button>
// // //         </CardFooter>
// // //       </Card>
// // //     </div>
// // //   );
// // // }


// // import React, { useState } from "react";
// // import { Eye, EyeOff } from "lucide-react"; 
// // import { useNavigate } from "react-router-dom";


// // export default function Signup() {
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [showConfirm, setShowConfirm] = useState(false);

// //   const [formData, setFormData] = useState({
// //     email: "",
// //     password: "",
// //     confirmPassword: "",
// //   });

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();

// //     if (formData.password !== formData.confirmPassword) {
// //       alert("Passwords do not match ❌");
// //       return;
// //     }

// //     alert("Signup Successful ✅");
// //     console.log(formData);
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-purple-900">
// //       <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-[0_0_40px_rgba(168,85,247,0.4)]">

// //         <h2 className="text-3xl font-bold text-center text-white mb-6">
// //           Create Account 🚀
// //         </h2>

// //         <form onSubmit={handleSubmit} className="space-y-5">

// //           {/* Email */}
// //           <div>
// //             <label className="text-sm text-gray-300">Email</label>
// //             <input
// //               type="email"
// //               name="email"
// //               required
// //               value={formData.email}
// //               onChange={handleChange}
// //               className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
// //               placeholder="you@example.com"
// //             />
// //           </div>

// //           {/* Password */}
// //           <div className="relative">
// //             <label className="text-sm text-gray-300">Password</label>
// //             <input
// //               type={showPassword ? "text" : "password"}
// //               name="password"
// //               required
// //               value={formData.password}
// //               onChange={handleChange}
// //               className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
// //               placeholder="••••••••"
// //             />
// //             <span
// //               className="absolute right-3 top-9 text-gray-300 cursor-pointer"
// //               onClick={() => setShowPassword(!showPassword)}
// //             >
// //               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
// //             </span>
// //           </div>

// //           {/* Confirm Password */}
// //           <div className="relative">
// //             <label className="text-sm text-gray-300">Confirm Password</label>
// //             <input
// //               type={showConfirm ? "text" : "password"}
// //               name="confirmPassword"
// //               required
// //               value={formData.confirmPassword}
// //               onChange={handleChange}
// //               className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
// //               placeholder="••••••••"
// //             />
// //             <span
// //               className="absolute right-3 top-9 text-gray-300 cursor-pointer"
// //               onClick={() => setShowConfirm(!showConfirm)}
// //             >
// //               {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
// //             </span>
// //           </div>

// //           {/* Button */}
// //           <button
// //             type="submit"
// //             className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-[1.02] transition-all shadow-lg"
// //           >
// //             Sign Up ✨
// //           </button>
// //         </form>

// //         <p className="text-center text-gray-400 text-sm mt-4">
// //           Already have an account?{" "}
// //           <span className="text-purple-400 cursor-pointer hover:underline">
// //             Login
// //           </span>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }
// import React, { useState } from "react";
// import { Eye, EyeOff } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match ❌");
//       return;
//     }

//     alert("Signup Successful ✅");
//     console.log(formData);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-purple-900">
//       <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-[0_0_40px_rgba(168,85,247,0.4)]">

//         <h2 className="text-3xl font-bold text-center text-white mb-6">
//           Create Account 🚀
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-5">

//           {/* Email */}
//           <div>
//             <label className="text-sm text-gray-300">Email</label>
//             <input
//               type="email"
//               name="email"
//               required
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
//               placeholder="you@example.com"
//             />
//           </div>

//           {/* Password */}
//           <div className="relative">
//             <label className="text-sm text-gray-300">Password</label>
//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               required
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
//               placeholder="••••••••"
//             />
//             <span
//               className="absolute right-3 top-9 text-gray-300 cursor-pointer"
//               onClick={() => setShowPassword(!showPassword)}
//             >
//               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//             </span>
//           </div>

//           {/* Confirm Password */}
//           <div className="relative">
//             <label className="text-sm text-gray-300">Confirm Password</label>
//             <input
//               type={showConfirm ? "text" : "password"}
//               name="confirmPassword"
//               required
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
//               placeholder="••••••••"
//             />
//             <span
//               className="absolute right-3 top-9 text-gray-300 cursor-pointer"
//               onClick={() => setShowConfirm(!showConfirm)}
//             >
//               {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
//             </span>
//           </div>

//           {/* 🔹 Forgot Password */}
//           <div className="text-right">
//             <button
//               type="button"
//               onClick={() => navigate("/forgot-password")}
//               className="text-sm text-purple-400 hover:underline"
//             >
//               Forgot password?
//             </button>
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-[1.02] transition-all shadow-lg"
//           >
//             Sign Up ✨
//           </button>
//         </form>

//         <p className="text-center text-gray-400 text-sm mt-4">
//           Already have an account?{" "}
//           <span
//             onClick={() => navigate("/login")}
//             className="text-purple-400 cursor-pointer hover:underline"
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    // call backend
    import('../lib/api').then(({ registerUser }) => {
      registerUser({ email: formData.email, password: formData.password })
        .then((res) => {
          alert(res.message || 'Signup successful');
          navigate('/login');
        })
        .catch((err) => {
          alert(err.message || JSON.stringify(err));
        });
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-purple-900">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-[0_0_40px_rgba(168,85,247,0.4)]">

        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Create Account 🚀
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* First & Last Name */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-300">First Name</label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="praveenkumar"
              />
            </div>

            <div>
              <label className="text-sm text-gray-300">Last Name</label>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Biradar"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="text-sm text-gray-300">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="••••••••"
            />
            <span
              className="absolute right-3 top-9 text-gray-300 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="text-sm text-gray-300">Confirm Password</label>
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="••••••••"
            />
            <span
              className="absolute right-3 top-9 text-gray-300 cursor-pointer"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-sm text-purple-400 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-[1.02] transition-all shadow-lg"
          >
            Sign Up ✨
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-purple-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

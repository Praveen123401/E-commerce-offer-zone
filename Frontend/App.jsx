// // // // // import React from "react"; 
// // // // // import {Button} from './components/Button' 
// // // // // import {createBrowserRouter, RouterProvider} from 'react-router-dom'
// // // // //  const App = () => {
// // // // //   return (
// // // // //     <div className="text-red-700">
// // // // //       HELLO WORLD 
// // // // //       <Button>Click me </Button> 
// // // // //       <button>Click me </button>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default App;
// // // // import React from "react";
// // // // import { Button } from "./components/Button";
// // // // import { createBrowserRouter, RouterProvider } from "react-router-dom";
// // // // import Navbar from "./components/Navbar";
// // // // import Home from "./pages/Home";
// // // // import Signup from "./pages/Signup"; 
// // // // import Login from "./pages/Login"; 
// // // // import AuthPage from "./pages/AuthPage";
// // // // import ForgotPassword from "./pages/ForgotPassword";
// // // // const router = createBrowserRouter([
// // // //   {
// // // //     path: "/",
// // // //     element: <Home />,
// // // //   },
// // // //   {
// // // //     path: "/HOME",
// // // //     element: <Home />,
// // // //   },
// // // //   {
// // // //     path: "/signup",
// // // //     element: <Signup />,
// // // //   },
// // // //   {
// // // //     path: "/login",
// // // //     element: <Login />,
// // // //   },
// // // // ]);

// // // // const App = () => {
// // // //   return <RouterProvider router={router} />;
// // // // };

// // // // export default App;
// // // import React from "react";
// // // import { createBrowserRouter, RouterProvider } from "react-router-dom";
// // // import Home from "./pages/Home";
// // // import Signup from "./pages/Signup";
// // // import Login from "./pages/Login";
// // // import ForgotPassword from "./pages/ForgotPassword"; 
// // // import Verify from "./pages/varify";

// // // const router = createBrowserRouter([
// // //   {
// // //     path: "/",
// // //     element: <Home />,
// // //   },
// // //   {
// // //     path: "/home",
// // //     element: <Home />,
// // //   },
// // //   {
// // //     path: "/signup",
// // //     element: <Signup />,
// // //   },
// // //   {
// // //     path: "/login",
// // //     element: <Login />,
// // //   },
// // //   {
// // //     path: "/forgot-password", // ✅ ADD THIS
// // //     element: <ForgotPassword />,
// // //   },
// // // ]);

// // // const App = () => {
// // //   return <RouterProvider router={router} />;
// // // };

// // // export default App;
// // import React from "react";
// // import { createBrowserRouter, RouterProvider } from "react-router-dom";

// // import Home from "./pages/Home";
// // import Signup from "./pages/Signup";
// // import Login from "./pages/Login";
// // import ForgotPassword from "./pages/ForgotPassword";
// // // import Verify from "./pages/Verify"; // ✅ FIXED
// // import Verify from "./pages/Verify"; 
// // import NotFound from "./pages/NotFound";

// // const router = createBrowserRouter([
// //   {
// //     path: "/",
// //     element: <Home />,
// //   },
// //   {
// //     path: "/home",
// //     element: <Home />,
// //   },
// //   {
// //     path: "/signup",
// //     element: <Signup />,
// //   },
// //   {
// //     path: "/login",
// //     element: <Login />,
// //   },
// //   {
// //     path: "/forgot-password",
// //     element: <ForgotPassword />,
// //   },
// //   {
// //     path: "/verify", // ✅ ADD THIS
// //     element: <Verify/>
// //   },
// // ]);

// // const App = () => {
// //   return <RouterProvider router={router} />;
// // };

// // export default App;

// import React from "react";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";

// import Home from "./pages/Home";
// import Signup from "./pages/Signup";
// import Login from "./pages/Login";
// import ForgotPassword from "./pages/ForgotPassword";
// import Verify from "./pages/Verify";
// import NotFound from "./pages/NotFound";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Home />,
//     errorElement: <NotFound />, // ✅ IMPORTANT
//   },
//   {
//     path: "/home",
//     element: <Home />,
//   },
//   {
//     path: "/signup",
//     element: <Signup />,
//   },
//   {
//     path: "/login",
//     element: <Login />,
//   },
//   {
//     path: "/forgot-password",
//     element: <ForgotPassword />,
//   },
//   {
//     path: "/verify",
//     element: <Verify />,
//   },
// ]);

// const App = () => {
//   return <RouterProvider router={router} />;
// };

// export default App;

import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./src/pages/Home";
import Signup from "./src/pages/Signup";
import Login from "./src/pages/Login";
import ForgotPassword from "./src/pages/ForgotPassword";
import Verify from "./src/pages/Verify";
import Logout from "./src/pages/Logout";   
import profile from "./src/pages/profile";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/home", element: <Home /> },
  { path: "/signup", element: <Signup /> },
  { path: "/login", element: <Login /> },
  { path: "/forgot-password", element: <ForgotPassword /> },
  { path: "/verify", element: <Verify /> }, // ✅ THIS
  { path: "/logout", element: <Logout /> }, 
  {path:"/profile", element:<h1>Profile</h1>}
]);

const App = () => {
  return <RouterProvider router={router} />;

};

export default App;

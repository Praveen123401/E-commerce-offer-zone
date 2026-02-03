// import React from "react";
// import { Button } from "./ui/button";
// import logo from "../assets/Hero.png"; 
// import Navbar from "./Navbar";

// const Hero = () => {
//   return (
//     <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="grid md:grid-cols-2 gap-16 items-center">
          
//           {/* LEFT CONTENT */}
//           <div>
//             <h1 className="text-4xl md:text-6xl font-bold mb-4">
//               Latest Electronics at Best Prices
//             </h1>

//             <p className="text-xl mb-6 text-blue-100">
//               Discover cutting-edge technology with unbeatable deals on
//               smartphones, laptops and more.
//             </p>

//             <div className="flex flex-col sm:flex-row gap-4">
//               <Button className="bg-white text-blue-600 hover:bg-gray-100">
//                 Shop Now
//               </Button>

//               <Button
//                 variant="outline"
//                 className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
//               >
//                 View Deals
//               </Button>
//             </div>
//           </div>
//         <div className="realative"> 
//             <img src={logo} alt="Hero.png" className="w-full h-auto" />

//         </div>
//           {/* RIGHT SIDE (OPTIONAL IMAGE SPACE) */}
//           <div className="hidden md:block">
//             {/* You can add hero image here later */}
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero; 

import React from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/Hero.png";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              E-commerce <br />
              <span className="text-blue-200">(offerzone)</span>
            </h1>

            <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-xl">
              Discover cutting-edge technology with unbeatable deals on
              smartphones, laptops, accessories, and more.
            </p>

            <div className="flex gap-5">
              <button
                onClick={() => navigate("/products")}
                className="bg-white text-blue-600 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Shop Now
              </button>

              <button
                onClick={() => navigate("/products")}
                className="border border-white px-7 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
              >
                View Details
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-white/10 p-8 rounded-3xl shadow-2xl">
              <img
                src={heroImg}
                alt="Featured Products"
                className="w-65 md:w-90 lg:w-105"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;


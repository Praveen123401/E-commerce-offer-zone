

// import React from "react";
// import { ShoppingCart } from "lucide-react";
// import { Link } from "react-router-dom"; 
// import logo from "../assets/Ekart.png";

// const Navbar = () => {
//   const user = true; // change to false to test logged-out state
//   const cartCount = 2; // demo cart count

//   return (
//     <header className="bg-pink-50 fixed w-full z-20 border-b border-pink-200">
//       <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-4">
        
//         {/* LOGO SECTION */}
//         <div>
//           <img
//             src={logo}
//             alt="Ekart Logo"
//             className="w-[100px]"
//           />
//         </div>

//         {/* NAV SECTION */}
//         <nav className="flex gap-10 items-center">
//           <ul className="flex gap-7 items-center text-xl font-semibold">
//             <li>
//               <Link to="/">Home</Link>
//             </li>

//             <li>
//               <Link to="/products">Products</Link>
//             </li>

//             {user && (
//               <li>
//                 <Link to="/profile">Hello User</Link>
//               </li>
//             )}
//           </ul>

//           {/* CART ICON */}
//           <Link to="/cart" className="relative">
//             <ShoppingCart size={28} />

//             {/* CART BADGE */}
//             <span className="bg-pink-500 rounded-full absolute text-white -top-3 -right-5 px-2 text-sm">
//               {cartCount}
//             </span>
//           </Link>
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

import React, { useState, useRef, useEffect } from "react";
import { ShoppingCart, Heart, User, ChevronDown, Package, Gift, CreditCard, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../assets/Ekart.png";

const Navbar = () => {
  const navigate = useNavigate();
  const { totalQuantity } = useSelector(state => state.cart);
  const wishlistItems = useSelector(state => state.wishlist.items);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // ✅ Simulating auth (replace later with real auth)
  const user = localStorage.getItem("token");
  const userName = localStorage.getItem("userName") || "User";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userName");
    navigate("/login");
    setShowDropdown(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-pink-50 fixed w-full z-20 border-b border-pink-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-4">

        {/* LOGO */}
        <img src={logo} alt="Ekart Logo" className="w-25" />

        {/* NAV */}
        <nav className="flex gap-10 items-center">
          <ul className="flex gap-7 items-center text-xl font-semibold">

            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/products">Products</Link>
            </li>

            {user ? (
              <li className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 hover:text-pink-600 transition"
                >
                  <User size={20} />
                  <span>Hello, {userName}</span>
                  <ChevronDown size={16} className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    {/* User Info */}
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="font-semibold text-gray-800">{userName}</p>
                      <p className="text-sm text-gray-500">Verified Account</p>
                    </div>

                    {/* Menu Items */}
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-pink-50 transition"
                      onClick={() => setShowDropdown(false)}
                    >
                      <User size={18} className="text-gray-600" />
                      <span className="text-gray-700">My Profile</span>
                    </Link>

                    <Link
                      to="/dashboard"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-pink-50 transition"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Package size={18} className="text-gray-600" />
                      <div>
                        <p className="text-gray-700 font-medium">Orders</p>
                        <p className="text-xs text-gray-500">Track, return, cancel orders</p>
                      </div>
                    </Link>

                    <Link
                      to="/wishlist"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-pink-50 transition"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Heart size={18} className="text-gray-600" />
                      <span className="text-gray-700">Wishlist</span>
                    </Link>

                    <Link
                      to="/dashboard"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-pink-50 transition"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Gift size={18} className="text-gray-600" />
                      <span className="text-gray-700">Rewards & Offers</span>
                    </Link>

                    <Link
                      to="/cart"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-pink-50 transition"
                      onClick={() => setShowDropdown(false)}
                    >
                      <CreditCard size={18} className="text-gray-600" />
                      <span className="text-gray-700">Gift Cards</span>
                    </Link>

                    <div className="border-t border-gray-200 mt-2"></div>

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition w-full text-left"
                    >
                      <LogOut size={18} className="text-red-600" />
                      <span className="text-red-600 font-medium">Logout</span>
                    </button>
                  </div>
                )}
              </li>
            ) : (
              <li>
                <Link to="/login" className="bg-pink-600 text-white px-6 py-2 rounded hover:bg-pink-700 transition">
                  Login
                </Link>
              </li>
            )}

          </ul>

          {/* WISHLIST */}
          <Link to="/wishlist" className="relative hover:text-pink-600 transition">
            <Heart size={28} />
            {wishlistItems.length > 0 && (
              <span className="bg-red-500 rounded-full absolute text-white -top-3 -right-5 px-2 text-sm font-bold">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* CART */}
          <Link to="/cart" className="relative hover:text-pink-600 transition">
            <ShoppingCart size={28} />
            {totalQuantity > 0 && (
              <span className="bg-pink-500 rounded-full absolute text-white -top-3 -right-5 px-2 text-sm font-bold">
                {totalQuantity}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

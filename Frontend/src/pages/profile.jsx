import React from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  // Mock user data (replace later with API)
  const user = {
    name: "Praveen Kumar",
    email: "praveen@gmail.com",
    phone: "+91 98765 43210",
    photo: "https://i.pravatar.cc/300?img=13",
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex items-center gap-6">
          <img
            src={user.photo}
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-white object-cover"
          />
          <div className="text-white">
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-blue-100 text-sm">E-commerce Customer</p>
          </div>
        </div>

        {/* BODY */}
        <div className="p-6 grid md:grid-cols-2 gap-6">

          {/* PERSONAL INFO */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="font-semibold text-lg mb-4">
              Personal Information
            </h3>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>

              <div>
                <p className="text-gray-500">Phone</p>
                <p className="font-medium">{user.phone}</p>
              </div>
            </div>
          </div>

          {/* ACCOUNT ACTIONS */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="font-semibold text-lg mb-4">
              Account Actions
            </h3>

            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Edit Profile
              </button>

              <button className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900 transition">
                Change Password
              </button>

              <button
                onClick={logout}
                className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;

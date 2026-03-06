// app/dashboard/page.js
"use client";

import MainLayout from "@/components/MainLayout";
import AnimatedContainer from "@/components/AnimatedContainer";
import LottieLoader from "@/components/LottieLoader";
import { useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/authSlice";

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    joined: "2023-06-01",
    avatar: "/default-avatar.png",
    bio: "Passionate developer and React/NextJS enthusiast.",
  });

  const [formData, setFormData] = useState({ ...user });

  // Handle edit form change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save profile (mock API)
  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setUser({ ...formData });
      setLoading(false);
      setEditOpen(false);
    }, 1000);
  };

  // Delete account (mock)
  const handleDelete = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      dispatch(logout());
    }, 1000);
  };

  return (
    <MainLayout>
      <AnimatedContainer>
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
          My Profile
        </h2>

        {loading ? (
          <div className="flex justify-center py-10">
            <LottieLoader width={80} />
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-6">
            {/* Left: Avatar & basic info */}
            <div className="flex-1 md:max-w-xs bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
              <div className="flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt="User Avatar"
                    className="w-28 h-28 rounded-full mx-auto mb-4 cursor-pointer border-2 border-gray-300"
                    onClick={() => document.getElementById('avatarInput').click()}
                  />
                  {/* Optional overlay icon */}
                  <div className="absolute bottom-0 right-0 bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs cursor-pointer">
                    ✎
                  </div>
                </div>
                      
                {/* Hidden file input */}
                <input
                  type="file"
                  id="avatarInput"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const imageUrl = URL.createObjectURL(file);
                      setUser((prev) => ({ ...prev, avatar: imageUrl }));
                      // 如果要上传到服务器，可以在这里做 API 调用
                    }
                  }}
                />
              
                <h3 className="text-xl font-semibold text-gray-800 mb-1">{user.name}</h3>
                <p className="text-gray-500 mb-2">{user.role}</p>
                <p className="text-gray-400 text-sm">Joined: {user.joined}</p>
                <p className="text-gray-600 mt-3 text-sm">{user.bio}</p>
              
                <button
                  onClick={() => setEditOpen(true)}
                  className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition transform hover:scale-105"
                >
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Right: Details / Settings */}
            <div className="flex-1 bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Account Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-500 text-sm">Full Name</p>
                  <p className="text-gray-800 font-medium">{user.name}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="text-gray-800 font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Role</p>
                  <p className="text-gray-800 font-medium">{user.role}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Joined</p>
                  <p className="text-gray-800 font-medium">{user.joined}</p>
                </div>
              </div>

              <button
                onClick={() => setDeleteOpen(true)}
                className="mt-6 w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition transform hover:scale-105">
                Delete Account
              </button>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {editOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}>
            <div className="bg-white p-6 rounded-2xl w-11/12 max-w-md shadow-lg transform transition-all duration-300 scale-95 opacity-0 animate-modal-in">
              <h3 className="text-lg font-semibold mb-4">Edit Profile</h3>
              <div className="flex flex-col gap-3">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="border p-2 rounded w-full"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="border p-2 rounded w-full"
                />
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="Role"
                  className="border p-2 rounded w-full"
                />
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Bio"
                  className="border p-2 rounded w-full"
                />
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => setEditOpen(false)}
                    className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Modal */}
        {deleteOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}>
            <div className="bg-white p-6 rounded-2xl w-11/12 max-w-md shadow-lg transform transition-all duration-300 scale-95 opacity-0 animate-modal-in">
              <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete your account? This action cannot be undone.
              </p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setDeleteOpen(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatedContainer>
    </MainLayout>
  );
}

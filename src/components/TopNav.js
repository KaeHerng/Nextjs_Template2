"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, Menu } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/authSlice";
import Sidebar from "./Sidebar";
import ThemeToggle from "./ThemeToogle";

export default function TopNav({ username = "John Doe", profilePic }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/login");
  };

  // 监听屏幕宽度，切换移动端状态
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <nav className="bg-white shadow px-4 md:px-6 py-3 flex justify-between items-center sticky top-0 z-30">
        {/* 左边: 移动端菜单按钮 + 网站名 */}
        <div className="flex items-center gap-2">
          {isMobile && (
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 rounded-md bg-blue-500 text-white hover:bg-blue-600 focus:outline-none"
            >
              <Menu size={20} />
            </button>
          )}
          <span className="text-2xl font-bold text-blue-600 ml-2">
            My App
          </span>
        </div>

        {/* 右边: 用户菜单 */}
        <div className="relative hidden md:flex">
          <div className="flex items-center justify-center"><ThemeToggle className="mr-4" /></div>
          <button
            className="flex items-center gap-2 bg-gray-100 p-1 rounded-full hover:bg-gray-200 focus:outline-none"
            onClick={() => setDropdownOpen(!dropdownOpen)}>
            <img
              src={profilePic || "/default-avatar.png"}
              alt="Profile"
              className="w-10 h-10 rounded-full border border-gray-300"
            />
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-15 w-48 bg-white shadow-lg rounded-md overflow-hidden z-50">
              <div className="px-4 py-2 text-gray-800 font-semibold border-b">
                {username}
              </div>
              <ul className="flex flex-col">
                <li>
                  <button
                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>

      {/* 移动端 Sidebar */}
      {isMobile && (
        <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      )}
    </>
  );
}

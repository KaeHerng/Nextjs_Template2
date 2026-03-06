"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AnimatedContainer from "@/components/AnimatedContainer";
import LottieLoader from "@/components/LottieLoader";
import { useAppDispatch } from "@/store/hooks";
import { loginSuccess } from "@/store/authSlice";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (email === "admin@gmail.com" && password === "123123") {
        const user = {
          id: 1,
          username: "admin",
          email: "admin@example.com",
          firstName: "Admin",
          lastName: "User",
          gender: "male",
          image: "/images/avatar.png",
          role: "admin",
        };
        const token = "fake-jwt-token";

        dispatch(loginSuccess({ user, token }));
        router.replace("/dashboard");
      } else {
        setError("Invalid credentials");
      }

      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 px-4 sm:px-6 lg:px-8">
      <AnimatedContainer>
        <form
          onSubmit={handleLogin}
          className="bg-white shadow-2xl rounded-3xl w-full max-w-md p-6 sm:p-8 md:p-10 flex flex-col items-center transition-all"
        >
          {/* 标题 */}
          <h2 className="text-3xl sm:text-3xl md:text-4xl font-extrabold mb-2 text-gray-800 text-center">
            Admin Panel
          </h2>
          <p className="text-gray-500 mb-6 text-center text-sm sm:text-base">
            Sign in to manage your dashboard
          </p>

          {/* 错误提示 */}
          {error && (
            <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm w-full text-center">
              {error}
            </div>
          )}

          {/* 输入框 */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 sm:p-3 md:p-4 mb-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition transform duration-200 focus:scale-105 focus:shadow-lg"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 sm:p-3 md:p-4 mb-6 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition transform duration-200 focus:scale-105 focus:shadow-lg"
            required
          />

          {/* Loading / Button */}
          {loading ? (
            <div className="w-full flex justify-center my-4">
              <LottieLoader width={60} className="animate-bounce" />
            </div>
          ) : (
            <button
              type="submit"
              className="w-full py-3 sm:py-3 md:py-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition transform duration-200 hover:scale-105 flex justify-center items-center"
              disabled={loading}>
              Sign In
            </button>
          )}

          {/* Optional: responsive "Forgot password" */}
          <p className="mt-4 text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
            Forgot password?
          </p>
        </form>
      </AnimatedContainer>
    </div>
  );
}

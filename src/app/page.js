"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";

export default function HomePage() {
  const router = useRouter();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard"); // 注意小写路径
    } else {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  return null; // 页面不渲染内容，只重定向
}

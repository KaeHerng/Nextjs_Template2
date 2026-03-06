// components/LottieLoader.js
"use client";

import Lottie from "lottie-react";
import loadingAnimation from "@/public/animations/loading.json";

export default function LottieLoader({ width = 200 }) {
  return (
    <div className="flex justify-center items-center my-0 mt-0">
      <Lottie animationData={loadingAnimation} loop={true} style={{ width }} />
    </div>
  );
}

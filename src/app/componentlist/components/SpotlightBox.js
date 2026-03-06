"use client";

import React from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

const SpotlightCard = ({
  title = "Hero",
  subtitle = "Byline",
  description = "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  const background = useMotionTemplate`
    radial-gradient(
      650px circle at ${mouseX}px ${mouseY}px,
      rgba(14, 165, 233, 0.15),
      transparent 80%
    )
  `;

  return (
    <div
      onMouseMove={handleMouseMove}
      className="group relative max-w-md rounded-xl border border-white/10 bg-gray-900 px-8 py-16 shadow-2xl overflow-hidden"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ background }}
      />

      <div className="relative z-10">
        <h3 className="text-base font-semibold leading-7 text-sky-500">
          {subtitle}
        </h3>

        <div className="mt-2 flex items-center gap-x-2">
          <span className="text-5xl font-bold tracking-tight text-white">
            {title}
          </span>
        </div>

        <p className="mt-6 text-base leading-7 text-gray-300">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function SpotlightBox() {
  return (
    <SpotlightCard
      title="React Magic"
      subtitle="Interactive UI"
      description="Beautiful spotlight hover effect powered by framer-motion."
    />
  );
}

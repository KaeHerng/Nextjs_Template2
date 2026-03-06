"use client";

export default function Marquee({
  children,
  direction = "left",
  speed = 10, // 秒数，越小越快
  pauseOnHover = true,
  className = "",
}) {
  return (
    <div
      className={`w-full overflow-hidden relative ${className}`}
      onMouseEnter={(e) => {
        if (pauseOnHover) e.currentTarget.querySelector(".marquee-inner").style.animationPlayState = "paused";
      }}
      onMouseLeave={(e) => {
        if (pauseOnHover) e.currentTarget.querySelector(".marquee-inner").style.animationPlayState = "running";
      }}
    >
      <div
        className={`marquee-inner flex gap-4`}
        style={{
          animation: `${direction === "left" ? "scroll-left" : "scroll-right"} ${speed}s linear infinite`,
        }}
      >
        <div className="flex gap-4 shrink-0">{children}</div>
        <div className="flex gap-4 shrink-0">{children}</div>
      </div>

      <style jsx>{`
        .marquee-inner {
          display: flex;
          flex-wrap: nowrap;
        }

        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        /* Mobile 自适应，保证不会超过父容器 */
        @media (max-width: 640px) {
          .marquee-inner > div {
            min-width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

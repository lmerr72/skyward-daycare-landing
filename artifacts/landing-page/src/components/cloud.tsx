import { motion } from "framer-motion";

export function Cloud({ className = "", delay = 0, duration = 20, scale = 1, opacity = 0.8 }: { className?: string, delay?: number, duration?: number, scale?: number, opacity?: number }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ x: "-10vw" }}
      animate={{ x: "110vw" }}
      transition={{
        repeat: Infinity,
        duration: duration,
        delay: delay,
        ease: "linear",
      }}
      style={{ opacity, transform: `scale(${scale})` }}
    >
      <svg
        width="180"
        height="120"
        viewBox="0 0 180 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M48.2917 64C48.2917 76.1503 38.4419 86 26.2917 86C14.1414 86 4.29166 76.1503 4.29166 64C4.29166 51.8497 14.1414 42 26.2917 42C27.5028 42 28.691 42.0977 29.8453 42.2831C33.8659 28.4687 46.402 18 59.2917 18C71.3934 18 81.6508 25.8824 85.9525 36.8523C90.5898 31.8407 96.9388 28.6667 103.958 28.6667C115.179 28.6667 124.545 36.7869 126.969 47.4697C130.648 45.4052 134.882 44.25 139.375 44.25C154.286 44.25 166.375 56.3383 166.375 71.25C166.375 86.1617 154.286 98.25 139.375 98.25C136.216 98.25 133.184 97.7073 130.372 96.7118C126.262 105.782 116.896 112 105.958 112C94.496 112 84.733 105.074 81.1633 95.3402C78.4727 96.9749 75.3117 97.9167 71.9583 97.9167C60.672 97.9167 51.2721 89.8142 48.9723 79.2081C48.7475 79.2384 48.5205 79.2536 48.2917 79.2536V64Z"
          fill="white"
        />
      </svg>
    </motion.div>
  );
}

import React from "react";
import { motion } from "framer-motion";
import useVolunteerCount from "../hooks/useVolunteerCount";

// "1,234 volunteers have joined" — updates live, and the number pops briefly
// each time it goes up. Renders nothing until the count has loaded.
export default function VolunteerCount({ className = "" }) {
  const count = useVolunteerCount();
  if (count === null) return null;

  return (
    <p
      className={`flex items-center gap-2 text-sm text-cyan-200 ${className}`}
      aria-live="polite"
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
      </span>
      <span>
        <motion.span
          key={count}
          initial={{ scale: 1.4, color: "#22d3ee" }}
          animate={{ scale: 1, color: "#ffffff" }}
          transition={{ duration: 0.5 }}
          className="inline-block font-bold"
        >
          {count.toLocaleString("en-IN")}
        </motion.span>{" "}
        {count === 1 ? "volunteer has" : "volunteers have"} joined
      </span>
    </p>
  );
}

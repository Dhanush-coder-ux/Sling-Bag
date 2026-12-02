import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const FlipWords = ({
  words = ["Everyday Carry", "Urban Nomads", "Minimalist Living", "Global Travel"],
  duration = 2800,
  className = ""
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, duration);

    return () => clearInterval(interval);
  }, [words, duration]);

  const currentWord = words[index];

  return (
    <span className="inline-block relative min-w-[260px] sm:min-w-[340px] text-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentWord}
          initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -24, filter: "blur(4px)" }}
          transition={{
            duration: 0.4,
            ease: [0.23, 1, 0.32, 1]
          }}
          className={`inline-block whitespace-nowrap ${className || "bg-gradient-to-r from-gray-950 via-gray-800 to-gray-950 bg-clip-text text-transparent"}`}
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

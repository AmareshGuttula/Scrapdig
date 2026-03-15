"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  className?: string;
  textClassName?: string;
  delay?: number;
  letterDelay?: number;
}

export function BlurText({ text, className, textClassName, delay = 0, letterDelay = 0.05 }: BlurTextProps) {
  const words = text.split(" ");
  let totalCharacterCount = 0;

  return (
    <span className={cn("inline-flex flex-wrap justify-center", className)}>
      {words.map((word, wordIndex) => {
        const wordNode = (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {word.split("").map((char, charIndex) => {
              const currentDelay = delay + totalCharacterCount * letterDelay;
              totalCharacterCount++;
              
              return (
                <motion.span
                  key={charIndex}
                  initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
                  animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: currentDelay, ease: "easeOut" }}
                  className={cn("inline-block", textClassName)}
                >
                  {char}
                </motion.span>
              );
            })}
            {wordIndex < words.length - 1 && (
              <span className="inline-block" style={{ width: '0.12em' }} />
            )}
          </span>
        );
        // We increment for the space, though not animated, to preserve timing
        if (wordIndex < words.length - 1) {
             totalCharacterCount++;
        }
        return wordNode;
      })}
    </span>
  );
}

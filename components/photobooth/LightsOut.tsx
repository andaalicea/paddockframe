"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LightsOutProps {
  onComplete: () => void;
}

export function LightsOut({ onComplete }: LightsOutProps) {
  const [lights, setLights] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLights((prev) => {
        if (prev >= 5) {
          clearInterval(timer);
          // Wait 1 second after all lights are red, then go green (onComplete)
          setTimeout(onComplete, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] fade-in">
      <h2 className="text-2xl font-bold tracking-tight mb-8 italic uppercase">It's Lights Out...</h2>
      <div className="flex gap-4 p-6 bg-foreground rounded-xl shadow-xl">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`w-10 h-10 rounded-full transition-colors duration-300 ${
              lights >= i ? "bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.8)]" : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
      <p className="text-muted-foreground mt-8 text-sm animate-pulse">Menyiapkan garasi pit...</p>
    </div>
  );
}

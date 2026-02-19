'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  scale: number;
  duration: number;
  delay: number;
}

export function MoonStars() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate stars only on client side to avoid hydration mismatch
    const newStars = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
      y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
      scale: Math.random() * 0.5 + 0.3,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Stars / Floating Particles */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-gold-400/60 rounded-full"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0, star.scale, 0],
            y: [star.y, star.y - 100], // Floating up slightly
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
          style={{
            left: star.x,
            top: star.y,
            width: star.scale * 4,
            height: star.scale * 4,
          }}
        />
      ))}

      {/* Hero Moon - Subtle Glow for Light Theme */}
      <motion.div
        className="absolute top-10 right-[10%] md:right-[15%] w-32 h-32 md:w-64 md:h-64 rounded-full bg-gold-300 blur-[100px] opacity-30"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}

'use client';

import { cn } from '@/lib/utils';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MouseEvent } from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
}

export function TiltCard({ children, className }: Props) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    damping: 15,
    stiffness: 150,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    damping: 15,
    stiffness: 150,
  });

  function onMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    mouseX.set((clientX - left) / width - 0.5);
    mouseY.set((clientY - top) / height - 0.5);
  }

  function onMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const maskImage = useMotionTemplate`radial-gradient(400px at ${useTransform(
    mouseX,
    (x) => x * 100 + 50
  )}% ${useTransform(mouseY, (y) => y * 100 + 50)}%, white, transparent)`;

  const style = {
    transformStyle: 'preserve-3d',
    rotateX,
    rotateY,
  } as any;

  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={style}
      className={cn(
        'relative group rounded-3xl transition-transform ease-out',
        className
      )}
    >
        <div style={{ transform: "translateZ(20px)" }} className="h-full">
            {children}
        </div>

      {/* Glare Effect */}
      <motion.div
        style={{ maskImage, WebkitMaskImage: maskImage }}
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-br from-white/30 via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
      />
    </motion.div>
  );
}

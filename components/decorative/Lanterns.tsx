'use client';

import { motion } from 'framer-motion';

export function Lanterns() {
  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-20">
      {/* Lantern 1 */}
      <motion.div
        className="absolute top-[-20px] left-[10%] md:left-[20%]"
        animate={{
          y: [0, 10, 0],
          rotate: [0, 2, 0],
          rotateX: [0, 5, 0],
          rotateY: [0, 5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      >
        <div className="w-0.5 h-20 md:h-32 bg-gold-600 mx-auto opacity-80"></div>
        <div className="w-10 h-16 md:w-16 md:h-24 bg-gradient-to-b from-gold-400 to-gold-600 rounded-lg relative shadow-lg">
           <div className="absolute inset-2 bg-cream-50/50 backdrop-blur-sm rounded border border-white/40 flex items-center justify-center">
             <div className="w-1 h-8 bg-gold-600/30 rounded-full blur-[2px]"></div>
           </div>
        </div>
      </motion.div>

      {/* Lantern 2 */}
      <motion.div
        className="absolute top-[-40px] right-[15%] md:right-[25%]"
        animate={{
          y: [0, 15, 0],
          rotate: [0, -2, 0],
          rotateX: [0, -5, 0],
          rotateY: [0, -5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      >
        <div className="w-0.5 h-32 md:h-48 bg-primary-700 mx-auto opacity-80"></div>
        <div className="w-12 h-20 md:w-20 md:h-28 bg-gradient-to-b from-primary-600 to-primary-800 rounded-lg relative shadow-lg">
           <div className="absolute inset-2 bg-cream-50/50 backdrop-blur-sm rounded border border-white/40 flex items-center justify-center">
             <div className="w-1 h-10 bg-gold-400/50 rounded-full blur-[2px]"></div>
           </div>
        </div>
      </motion.div>
    </div>
  );
}

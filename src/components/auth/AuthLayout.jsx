import React from "react";
import { motion } from "framer-motion";

export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090B]">

      {/* Animated Grid */}

      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow 1 */}

      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, 50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-indigo-500/20 blur-[160px]"
      />

      {/* Glow 2 */}

      <motion.div
        animate={{
          x: [0, -60, 0],
          y: [0, -60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0 w-[550px] h-[550px] rounded-full bg-cyan-500/20 blur-[180px]"
      />

      {/* Glow 3 */}

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-[140px]"
      />

      {/* Floating Dots */}

      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 0.2,
            y: Math.random() * 800,
            x: Math.random() * 1600,
          }}
          animate={{
            y: [
              Math.random() * 800,
              Math.random() * 800,
            ],
            opacity: [0.15, 0.6, 0.15],
          }}
          transition={{
            duration: 6 + Math.random() * 6,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute w-2 h-2 rounded-full bg-white/20"
        />
      ))}

      {/* Background Gradient */}

      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-indigo-900/30" />

      {/* Content */}

      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
}
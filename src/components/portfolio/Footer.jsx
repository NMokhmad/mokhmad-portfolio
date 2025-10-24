import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#0b0c10] border-t border-[#00e5ff]/20 py-12 px-6">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#cccccc] text-center md:text-left"
          >
            Conçu et développé avec{" "}
            <Heart className="inline w-4 h-4 text-red-500 fill-current animate-pulse" /> par{" "}
            <span className="text-[#00e5ff] font-semibold">Mokhmad Noutsoulkhanov</span> — 2025
          </motion.p>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {["Next.js", "Three.js", "Framer Motion", "Tailwind"].map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#1a1d29] border border-[#00e5ff]/30 rounded-full text-sm text-[#cccccc] hover:text-[#00e5ff] hover:border-[#00e5ff]/50 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="mt-8 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-[#00e5ff] to-[#6a00ff]"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
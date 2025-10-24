
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "./useInView"; // Changed import path for useInView

export default function SkillsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const skills = {
    Frontend: [
      { name: "React", color: "#61DAFB" },
      { name: "Next.js", color: "#ffffff" },
      { name: "Vue.js", color: "#4FC08D" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind CSS", color: "#06B6D4" },
      { name: "Three.js", color: "#000000" },
    ],
    Backend: [
      { name: "Node.js", color: "#339933" },
      { name: "Express", color: "#ffffff" },
      { name: "PostgreSQL", color: "#4169E1" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Prisma", color: "#2D3748" },
      { name: "REST API", color: "#00e5ff" },
    ],
    Outils: [
      { name: "Git", color: "#F05032" },
      { name: "Docker", color: "#2496ED" },
      { name: "Figma", color: "#F24E1E" },
      { name: "VS Code", color: "#007ACC" },
      { name: "Vercel", color: "#ffffff" },
      { name: "Firebase", color: "#FFCA28" },
    ],
  };

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-[#0b0c10] to-[#1a1d29]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#6a00ff]">
            Compétences
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {Object.entries(skills).map(([category, items], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-8 text-[#00e5ff]">{category}</h3>
              <div className="space-y-4">
                {items.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.2 + index * 0.1 }}
                    className="group relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                    <div className="relative bg-[#1a1d29] rounded-2xl p-5 border border-[#00e5ff]/20 backdrop-blur-sm hover:border-[#00e5ff]/50 transition-all duration-300 flex items-center gap-4">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: skill.color,
                          boxShadow: `0 0 20px ${skill.color}`,
                        }}
                      />
                      <span className="text-lg font-semibold text-white">{skill.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Skill Orbs */}
        <div className="relative mt-20 h-[400px] hidden lg:block">
          <div className="absolute inset-0">
            {["React", "Node.js", "TypeScript", "PostgreSQL", "Next.js", "Tailwind"].map(
              (skill, index) => (
                <motion.div
                  key={skill}
                  className="absolute bg-gradient-to-r from-[#00e5ff]/20 to-[#6a00ff]/20 backdrop-blur-sm border border-[#00e5ff]/30 rounded-full px-6 py-3 font-semibold text-white shadow-lg"
                  style={{
                    left: `${15 + index * 14}%`,
                    top: `${20 + (index % 3) * 30}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 3 + index * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{
                    scale: 1.2,
                    boxShadow: "0 0 30px rgba(0, 229, 255, 0.5)",
                  }}
                >
                  {skill}
                </motion.div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

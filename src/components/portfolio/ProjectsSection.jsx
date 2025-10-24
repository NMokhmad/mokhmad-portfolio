
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "./useInView"; // Changed import path
import { ExternalLink, Github } from "lucide-react";

export default function ProjectsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const projects = [
    {
      title: "WorkOS",
      description: "Application de productivité complète avec gestion de tâches, calendrier et collaboration en temps réel",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
      gradient: "from-blue-500 to-cyan-500",
      size: "large",
    },
    {
      title: "AppFit",
      description: "Application fitness et nutrition avec suivi des entraînements et plans alimentaires personnalisés",
      stack: ["React", "Node.js", "MongoDB", "Express"],
      gradient: "from-green-500 to-emerald-500",
      size: "medium",
    },
    {
      title: "Bricoland",
      description: "Plateforme e-commerce complète inspirée de Leroy Merlin avec panier et système de paiement",
      stack: ["React", "Redux", "Stripe", "Tailwind"],
      gradient: "from-orange-500 to-red-500",
      size: "medium",
    },
    {
      title: "Skillswap",
      description: "Plateforme d'échange de compétences permettant de connecter apprenants et experts",
      stack: ["Vue.js", "Firebase", "Vuetify"],
      gradient: "from-purple-500 to-pink-500",
      size: "small",
    },
    {
      title: "Portfolio Personnel",
      description: "Portfolio interactif et immersif avec animations 3D et expériences utilisateur innovantes",
      stack: ["Next.js", "Three.js", "Framer Motion"],
      gradient: "from-indigo-500 to-blue-500",
      size: "small",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6 bg-[#0b0c10]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#6a00ff]">
            Projets
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`group relative rounded-3xl overflow-hidden ${
                project.size === "large"
                  ? "md:col-span-2 md:row-span-2"
                  : project.size === "medium"
                  ? "md:row-span-2"
                  : ""
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
              />
              
              <div className="relative h-full bg-[#1a1d29] border border-[#00e5ff]/20 group-hover:border-[#00e5ff]/50 transition-all duration-300 p-8 flex flex-col justify-between backdrop-blur-sm">
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500`} />

                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-[#cccccc] group-hover:from-[#00e5ff] group-hover:to-[#6a00ff] transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-[#cccccc] text-base leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="relative z-10">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-[#0b0c10]/50 border border-[#00e5ff]/30 rounded-full text-sm text-[#00e5ff] backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] rounded-lg font-semibold hover:scale-105 transition-transform duration-300">
                      <ExternalLink className="w-4 h-4" />
                      Live
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-[#00e5ff] rounded-lg font-semibold hover:bg-[#00e5ff]/10 transition-all duration-300">
                      <Github className="w-4 h-4" />
                      Code
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

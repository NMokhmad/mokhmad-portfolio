
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "./useInView"; // Changed import source
import { GraduationCap, Award, Briefcase } from "lucide-react";

export default function TimelineSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const timeline = [
    {
      year: "2024",
      title: "Titre professionnel Développeur Web & Web Mobile",
      description: "Formation intensive de 8 mois chez O'clock",
      icon: GraduationCap,
      color: "from-[#00e5ff] to-[#6a00ff]",
    },
    {
      year: "2024",
      title: "Certification Opquast",
      description: "Score de 700/1000 - Maîtrise de la qualité web",
      icon: Award,
      color: "from-[#6a00ff] to-[#00e5ff]",
    },
    {
      year: "2024",
      title: "Projets Professionnels",
      description: "Développement de 10+ applications web complètes",
      icon: Briefcase,
      color: "from-[#00e5ff] to-[#6a00ff]",
    },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 bg-[#0b0c10]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#6a00ff]">
            Parcours & Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#00e5ff] via-[#6a00ff] to-[#00e5ff] opacity-30" />

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }`}
            >
              <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-12" : "text-left pl-12"}`}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="group relative"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
                  <div className="relative bg-[#1a1d29] rounded-3xl p-8 border border-[#00e5ff]/20 backdrop-blur-sm hover:border-[#00e5ff]/50 transition-all duration-300">
                    <div className="flex items-center gap-4 mb-4" style={{ justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start' }}>
                      <item.icon className="w-8 h-8 text-[#00e5ff]" />
                      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#6a00ff]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[#cccccc] text-lg mb-2">{item.description}</p>
                    <span className="inline-block px-4 py-1 bg-gradient-to-r from-[#00e5ff]/20 to-[#6a00ff]/20 border border-[#00e5ff]/30 rounded-full text-sm font-semibold text-[#00e5ff]">
                      {item.year}
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Timeline Node */}
              <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="relative"
                >
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${item.color}`} />
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.color} blur-lg opacity-70 animate-pulse`} />
                </motion.div>
              </div>

              <div className="w-5/12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

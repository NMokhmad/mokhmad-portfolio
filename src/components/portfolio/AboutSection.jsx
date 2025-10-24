import React, { memo } from "react";
import { motion } from "framer-motion";
import { useInView } from "./useInView";
import { Code, Layers, Zap } from "lucide-react";

// Constants extraites pour éviter les re-créations
const STATS_DATA = [
  { value: 8, label: "Mois de formation intensive", icon: Zap },
  { value: 10, label: "Projets réalisés", icon: Code },
  { value: 700, label: "Score Opquast /1000", icon: Layers },
];

const ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const SLIDE_VARIANTS = {
  hiddenLeft: { opacity: 0, x: -50 },
  hiddenRight: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

// Composant séparé pour la carte de statistique
const StatCard = memo(({ stat, index, inView }) => {
  const Icon = stat.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
      <div className="relative bg-[#1a1d29] rounded-2xl p-6 border border-[#00e5ff]/20 backdrop-blur-sm hover:border-[#00e5ff]/50 transition-all duration-300">
        <Icon className="w-8 h-8 text-[#00e5ff] mb-3" aria-hidden="true" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
          className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] mb-2"
        >
          {stat.value}
          {index === 1 && "+"}
        </motion.div>
        <p className="text-[#cccccc] text-sm">{stat.label}</p>
      </div>
    </motion.div>
  );
});

StatCard.displayName = "StatCard";

// Composant séparé pour l'image de profil
const ProfileImage = memo(({ inView }) => (
  <motion.div
    initial="hiddenLeft"
    animate={inView ? "visible" : "hiddenLeft"}
    variants={SLIDE_VARIANTS}
    transition={{ duration: 0.8, delay: 0.2 }}
    className="relative group"
  >
    <div className="relative w-full aspect-square max-w-md mx-auto">
      <div className="absolute inset-0 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
      <div className="relative w-full h-full bg-gradient-to-br from-[#1a1d29] to-[#0b0c10] rounded-3xl border-2 border-[#00e5ff]/30 overflow-hidden backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00e5ff]/10 to-[#6a00ff]/10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="w-48 h-48 rounded-full bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] flex items-center justify-center text-8xl font-bold"
            role="img"
            aria-label="Lettre M représentant le profil"
          >
            M
          </div>
        </div>
      </div>
    </div>
  </motion.div>
));

ProfileImage.displayName = "ProfileImage";

// Composant séparé pour le contenu texte
const AboutContent = memo(({ inView }) => (
  <motion.div
    initial="hiddenRight"
    animate={inView ? "visible" : "hiddenRight"}
    variants={SLIDE_VARIANTS}
    transition={{ duration: 0.8, delay: 0.4 }}
    className="space-y-8"
  >
    <div className="prose prose-invert prose-lg max-w-none">
      <p className="text-[#cccccc] text-lg leading-relaxed">
        Formé à la <span className="text-[#00e5ff] font-semibold">conception</span> et au{" "}
        <span className="text-[#6a00ff] font-semibold">développement web</span>, j'aime
        créer des interfaces raffinées et des backends performants.
      </p>
      <p className="text-[#cccccc] text-lg leading-relaxed">
        J'accorde une grande importance à la{" "}
        <span className="text-[#00e5ff] font-semibold">qualité</span>,{" "}
        <span className="text-[#6a00ff] font-semibold">l'accessibilité</span> et la{" "}
        <span className="text-[#00e5ff] font-semibold">performance</span>.
      </p>
    </div>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {STATS_DATA.map((stat, index) => (
        <StatCard key={stat.label} stat={stat} index={index} inView={inView} />
      ))}
    </div>
  </motion.div>
));

AboutContent.displayName = "AboutContent";

// Composant principal
const AboutSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section 
      ref={ref} 
      id="about"
      className="relative py-32 px-6 bg-gradient-to-b from-[#0b0c10] to-[#1a1d29]"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={ANIMATION_VARIANTS}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 
            id="about-heading"
            className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#6a00ff]"
          >
            À Propos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] mx-auto rounded-full" aria-hidden="true" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ProfileImage inView={inView} />
          <AboutContent inView={inView} />
        </div>
      </div>
    </section>
  );
};

export default memo(AboutSection);
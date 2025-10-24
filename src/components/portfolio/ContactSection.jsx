
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "./useInView";
import { Mail, Linkedin, Github, Send } from "lucide-react";

export default function ContactSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setFormData({ name: "", email: "", message: "" });
  };

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "#", color: "#0077B5" },
    { icon: Github, label: "GitHub", href: "#", color: "#ffffff" },
    { icon: Mail, label: "Email", href: "mailto:mokhmad@example.com", color: "#00e5ff" },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-[#1a1d29] to-[#0b0c10]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#6a00ff]">
            Contact
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] mx-auto rounded-full" />
          <p className="text-[#cccccc] text-xl mt-8">
            Une idée de projet ? Travaillons ensemble !
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
            <form
              onSubmit={handleSubmit}
              className="relative bg-[#1a1d29]/80 backdrop-blur-xl rounded-3xl p-8 border border-[#00e5ff]/20 space-y-6"
            >
              <div>
                <label className="block text-[#cccccc] mb-2 font-semibold">Nom</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-[#0b0c10]/50 border border-[#00e5ff]/30 rounded-xl px-4 py-3 text-white focus:border-[#00e5ff] focus:outline-none focus:ring-2 focus:ring-[#00e5ff]/50 transition-all duration-300"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label className="block text-[#cccccc] mb-2 font-semibold">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full bg-[#0b0c10]/50 border border-[#00e5ff]/30 rounded-xl px-4 py-3 text-white focus:border-[#00e5ff] focus:outline-none focus:ring-2 focus:ring-[#00e5ff]/50 transition-all duration-300"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label className="block text-[#cccccc] mb-2 font-semibold">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full bg-[#0b0c10]/50 border border-[#00e5ff]/30 rounded-xl px-4 py-3 text-white focus:border-[#00e5ff] focus:outline-none focus:ring-2 focus:ring-[#00e5ff]/50 transition-all duration-300 resize-none"
                  placeholder="Votre message..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] rounded-xl py-4 font-bold text-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#00e5ff]/50 transition-all duration-300 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Envoyer le message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00e5ff] to-[#6a00ff] rounded-3xl blur-2xl opacity-20" />
              <div className="relative bg-[#1a1d29]/80 backdrop-blur-xl rounded-3xl p-8 border border-[#00e5ff]/20">
                <h3 className="text-2xl font-bold mb-6 text-white">Retrouvez-moi sur</h3>
                <div className="space-y-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="group flex items-center gap-4 p-4 bg-[#0b0c10]/50 border border-[#00e5ff]/20 rounded-xl hover:border-[#00e5ff]/50 transition-all duration-300"
                    >
                      <div className="relative">
                        <social.icon className="w-6 h-6 text-[#00e5ff]" />
                        <div
                          className="absolute inset-0 blur-lg opacity-0 group-hover:opacity-70 transition-opacity duration-300"
                          style={{ backgroundColor: social.color }}
                        />
                      </div>
                      <span className="text-lg font-semibold text-white">{social.label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#6a00ff] to-[#00e5ff] rounded-3xl blur-2xl opacity-20" />
              <div className="relative bg-[#1a1d29]/80 backdrop-blur-xl rounded-3xl p-8 border border-[#00e5ff]/20">
                <h3 className="text-2xl font-bold mb-4 text-white">Disponibilité</h3>
                <p className="text-[#cccccc] text-lg leading-relaxed">
                  Actuellement disponible pour des missions en{" "}
                  <span className="text-[#00e5ff] font-semibold">freelance</span> ou des{" "}
                  <span className="text-[#6a00ff] font-semibold">opportunités CDI</span>.
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#00e5ff] animate-pulse" />
                  <span className="text-[#00e5ff] font-semibold">Disponible immédiatement</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}










"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const experiences = [
  {
    year: "2023 - Present",
    role: "Software Developer",
    company: "Amzur Technologies",
    description: "Designing and developing responsive enterprise interfaces with Angular, React, PrimeNG, Tailwind, and Bootstrap.",
    achievements: ["Star Performer Award", "30% faster prototyping", "Angular v9 → v19 migration"],
  },
];

const stats = [
  { value: "2.5+", label: "Years Experience", icon: "⏱️" },
  { value: "15+", label: "Projects Delivered", icon: "🚀" },
  { value: "30%", label: "Faster Prototyping", icon: "⚡" },
  { value: "100%", label: "Client Satisfaction", icon: "💎" },
];

const expertise = [
  {
    category: "Design",
    items: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "Design Systems"],
    gradient: "from-purple-500 to-pink-500",
    icon: "🎨",
  },
  {
    category: "Development",
    items: ["Angular", "React", "Next.js", "TypeScript", "Tailwind CSS"],
    gradient: "from-amber-500 to-orange-500",
    icon: "💻",
  },
  {
    category: "Collaboration",
    items: ["Jira", "Git", "Agile", "Cross-functional Teams", "A/B Testing"],
    gradient: "from-cyan-500 to-blue-500",
    icon: "🤝",
  },
];

export default function About() {
  const [activeExpertise, setActiveExpertise] = useState(0);

  return (
    <section id="about" className="py-24 bg-[#0a0a0a] overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with creative typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-full text-sm text-amber-400 mb-6"
          >
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            About Me
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Crafting </span>
            <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            UI/UX Designer & Front-End Developer passionate about transforming complex 
            ideas into beautiful, intuitive interfaces that users love.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-br from-[#1a1a1a] to-[#151515] border border-[#2a2a2a] rounded-2xl p-6 text-center group-hover:border-amber-500/30 transition-colors">
                <span className="text-3xl mb-2 block">{stat.icon}</span>
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          {/* Left - Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative h-full">
              {/* Decorative gradient border */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-amber-500 via-orange-500 to-pink-500 rounded-3xl opacity-20 blur-sm" />
              
              <div className="relative bg-[#0f0f0f] rounded-3xl p-8 h-full border border-[#2a2a2a]">
                {/* Profile Section */}
                <div className="flex items-start gap-6 mb-8">
                  <motion.div
                    className="relative flex-shrink-0"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-0.5">
                      <div className="w-full h-full bg-[#1a1a1a] rounded-2xl flex items-center justify-center">
                        <span className="text-4xl">👩‍💻</span>
                      </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-[#0f0f0f]" />
                  </motion.div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">Niharika Suru</h3>
                    <p className="text-amber-400 font-medium mb-2">UI/UX Designer & Developer</p>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Visakhapatnam, India
                    </div>
                  </div>
                </div>

                {/* Bio Text */}
                <p className="text-gray-300 leading-relaxed mb-8">
                  With <span className="text-amber-400 font-semibold">2.5+ years</span> of experience, 
                  I specialize in creating intuitive, responsive, and accessible applications. 
                  My expertise spans user research, wireframing, prototyping, and building 
                  scalable web apps that drive business outcomes.
                </p>

                {/* Achievement Badges */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-amber-500/10 to-transparent rounded-xl border-l-2 border-amber-500">
                    <span className="text-xl">🏆</span>
                    <span className="text-gray-300 text-sm">Star Performer | Jan - Mar 2024</span>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-purple-500/10 to-transparent rounded-xl border-l-2 border-purple-500">
                    <span className="text-xl">🎯</span>
                    <span className="text-gray-300 text-sm">Hackathon - ERP Revenue Leakage Analysis</span>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-xl border-l-2 border-cyan-500">
                    <span className="text-xl">🤖</span>
                    <span className="text-gray-300 text-sm">AI-Powered Development with GitHub Copilot</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Expertise Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="space-y-4">
              {/* Expertise Tabs */}
              <div className="flex gap-2 p-1 bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a]">
                {expertise.map((exp, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setActiveExpertise(index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      activeExpertise === index
                        ? `bg-gradient-to-r ${exp.gradient} text-white shadow-lg`
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <span>{exp.icon}</span>
                    <span className="hidden sm:inline">{exp.category}</span>
                  </motion.button>
                ))}
              </div>

              {/* Active Expertise Content */}
              <motion.div
                key={activeExpertise}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-[#1a1a1a] to-[#151515] border border-[#2a2a2a] rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${expertise[activeExpertise].gradient} flex items-center justify-center text-2xl`}>
                    {expertise[activeExpertise].icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">{expertise[activeExpertise].category}</h4>
                    <p className="text-gray-400 text-sm">Core competencies & tools</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {expertise[activeExpertise].items.map((item, index) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className={`px-4 py-2 bg-gradient-to-r ${expertise[activeExpertise].gradient} bg-opacity-10 border border-white/10 rounded-full text-sm text-white cursor-default`}
                      style={{
                        background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)`,
                      }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Experience Timeline */}
              <div className="bg-gradient-to-br from-[#1a1a1a] to-[#151515] border border-[#2a2a2a] rounded-2xl p-6">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-sm">💼</span>
                  Experience
                </h4>
                
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-6 border-l-2 border-amber-500/30"
                  >
                    <div className="absolute left-0 top-0 w-3 h-3 -translate-x-[7px] rounded-full bg-amber-500" />
                    <span className="inline-block px-3 py-1 bg-amber-500/10 text-amber-400 text-xs font-medium rounded-full mb-2">
                      {exp.year}
                    </span>
                    <h5 className="text-white font-semibold">{exp.role}</h5>
                    <p className="text-amber-400 text-sm mb-2">{exp.company}</p>
                    <p className="text-gray-400 text-sm mb-3">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.achievements.map((achievement, i) => (
                        <span key={i} className="px-2 py-1 bg-[#2a2a2a] rounded text-xs text-gray-300">
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-[#1a1a1a] to-[#151515] border border-[#2a2a2a] rounded-2xl">
            <p className="text-gray-400">Want to know more about my journey?</p>
            <motion.a
              href="/resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold rounded-full hover:from-amber-400 hover:to-amber-500 transition-all duration-300 shadow-lg shadow-amber-500/25"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

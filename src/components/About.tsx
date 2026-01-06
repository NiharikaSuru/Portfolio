"use client";

import { motion } from "framer-motion";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./ScrollReveal";

const skills = [
  {
    icon: (
      <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: "UI/UX Design",
    description:
      "Creating intuitive wireframes, prototypes, and user-centric interfaces using Figma, Adobe XD, and modern design practices.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Front End Development",
    description:
      "Building responsive, accessible applications with Angular, React, HTML, CSS, Tailwind, and modern frameworks.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Agile Collaboration",
    description:
      "Working effectively in cross-functional teams with BA, QA, and developers using Jira & Git for sprint delivery.",
  },
];

const techStack = [
  "Angular",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Figma",
  "TypeScript",
];

const highlights = [
  { label: "Years Experience", value: "2.5+" },
  { label: "Projects Delivered", value: "15+" },
  { label: "Star Performer", value: "2024" },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div className="space-y-8">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full text-sm text-amber-400 mb-4">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                About Me
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Crafting Digital<br />
                <span className="text-amber-400">Experiences</span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                UI/UX Designer & Front-End Developer with 2.5 years of experience
                delivering intuitive, responsive, and accessible applications. 
                Skilled in user research, wireframing, prototyping, and building 
                scalable web apps.
              </p>
            </ScrollReveal>

            {/* Highlights Row */}
            <ScrollReveal delay={0.1}>
              <div className="flex flex-wrap gap-6">
                {highlights.map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-amber-400 mb-1">
                      {item.value}
                    </div>
                    <div className="text-gray-400 text-sm">{item.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Skills Cards */}
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5 hover:border-amber-500/30 transition-colors duration-300 h-full"
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-3">
                      {skill.icon}
                    </div>
                    <h3 className="text-white font-semibold mb-2">{skill.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{skill.description}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Tech Stack Badges */}
            <ScrollReveal delay={0.3}>
              <p className="text-gray-500 text-sm mb-3">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, index) => (
                  <motion.span
                    key={index}
                    className="px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-gray-300 hover:border-amber-500/30 transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Content - Profile Card */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm">
                {/* Main Card */}
                <motion.div 
                  className="relative bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 overflow-hidden"
                  whileHover={{ borderColor: "rgba(245, 158, 11, 0.2)" }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Profile Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div className="w-16 h-16 bg-amber-500/10 rounded-xl flex items-center justify-center">
                        <svg className="w-8 h-8 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#1a1a1a]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Niharika Suru</h3>
                      <p className="text-amber-400 text-sm">UI/UX Designer & Developer</p>
                    </div>
                  </div>

                  {/* Info Items */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-gray-300">Visakhapatnam, India</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-300">Amzur Technologies</span>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="space-y-2">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Achievements</p>
                    <div className="flex items-center gap-2 px-3 py-2 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a]">
                      <span className="text-amber-400">🏆</span>
                      <span className="text-gray-300 text-sm">Star Performer Q1 2024</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a]">
                      <span className="text-amber-400">🎯</span>
                      <span className="text-gray-300 text-sm">Hackathon Participant</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a]">
                      <span className="text-amber-400">⚡</span>
                      <span className="text-gray-300 text-sm">30% Faster Prototyping</span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="mt-6 pt-4 border-t border-[#2a2a2a]">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Status</span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-xs text-green-400">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        Available for work
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Decorative accent */}
                <div className="absolute -z-10 top-4 right-4 w-full h-full bg-amber-500/5 rounded-2xl" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./ScrollReveal";

const projects = [
  {
    title: "GreenRoot",
    description: "Plant & gardening e-commerce platform with a modern, user-friendly shopping experience.",
    technologies: ["React", "UI/UX", "Tailwind"],
    liveUrl: "https://appgreenroot.netlify.app/",
    githubUrl: "https://github.com/NiharikaSuru/GreenRoot",
  },
  {
    title: "CarePulse",
    description: "Healthcare appointment and patient management application with clean dashboards.",
    technologies: ["React", "UX Design"],
    liveUrl: "https://appcarepulse.netlify.app/",
    githubUrl: "https://github.com/NiharikaSuru/CarePulse",
  },
  {
    title: "Smart Jewel Craft",
    description: "Jewelry estimation and analysis platform with expert-driven cost insights.",
    technologies: ["Angular", "UX Research"],
    liveUrl: "https://smartjewelcraft.netlify.app/",
    githubUrl: "https://github.com/NiharikaSuru/Smart_Jewel_Craft",
  },
];


function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="bg-[#1a1a1a] border border-[#2a2a2a]
             rounded-2xl p-6 flex flex-col
             hover:border-amber-500/40 transition-all duration-500"
    >
      <h3 className="text-white text-xl font-semibold mb-2">
        {project.title}
      </h3>

      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.technologies.map((tech, i) => (
          <span
            key={i}
            className="px-3 py-1 text-xs rounded-full
                   bg-[#0a0a0a] border border-[#2a2a2a]
                   text-gray-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-4 mt-auto">
        <a
          href={project.liveUrl}
          target="_blank"
          className="text-amber-400 hover:text-amber-300 text-sm font-medium transition"
        >
          Live Demo →
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          className="text-gray-400 hover:text-white text-sm transition"
        >
          GitHub →
        </a>
      </div>
    </motion.div>

  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Projects
            </h2>
            <p className="text-gray-400 max-w-2xl">
              A selection of my recent work. Each project represents a unique
              challenge and solution.
            </p>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
